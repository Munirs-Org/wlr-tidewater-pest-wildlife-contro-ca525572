/**
 * Extended + e-commerce module for the universal analytics framework (schema 2.1).
 *
 * Adds, on top of track.ts:
 *   - E-commerce: GA4 standard events (view_item_list, select_item, view_item,
 *     add_to_wishlist, add_to_cart, remove_from_cart, view_cart, begin_checkout,
 *     add_shipping_info, add_payment_info, purchase, view_promotion,
 *     select_promotion) in the GA4 `ecommerce` object format.
 *   - Extended content interactions declared with data-track-action
 *     (tabs, carousels, gallery images, cart drawer, articles, tags, filters,
 *     variant swatches, back-to-top, share, map, downloads ...).
 *   - Automatic file-download detection.
 *   - YouTube + Vimeo embedded video tracking (native <video> is in track.ts).
 *   - Account outcomes (login / register / password reset) as user_interaction.
 *   - Optional non-personal form qualifiers (data-track-value on selects/radios).
 *
 * Privacy rules are the same as track.ts: no free-text form values, no emails,
 * phone numbers, names, addresses, query strings or error messages.
 */
import {
  componentName,
  contextParams,
  eventSection,
  markAnalyticsHandled,
  normalizedText,
  pushDataLayer,
  safeLinkTarget,
  trackAnalyticsEvent,
} from './track';

/* ───────────────────────────── configuration ───────────────────────────── */

export interface ExtendedTrackingConfig {
  /** ISO 4217 currency used when an event does not specify one. */
  currency?: string;
  /** Selector that indicates a failed account form after a full page reload. */
  accountErrorSelector?: string;
  /** Share of a product card that must be visible to count as an impression. */
  impressionThreshold?: number;
}

const config: Required<ExtendedTrackingConfig> = {
  currency: 'USD',
  accountErrorSelector:
    '[data-account-error], .woocommerce-error, .wc-block-components-notice-banner.is-error',
  impressionThreshold: 0.5,
};

type Params = Record<string, string | number | boolean | undefined>;

/* ─────────────────────────────── e-commerce ─────────────────────────────── */

export const ECOMMERCE_EVENTS = [
  'view_item_list',
  'select_item',
  'view_item',
  'add_to_wishlist',
  'add_to_cart',
  'remove_from_cart',
  'view_cart',
  'begin_checkout',
  'add_shipping_info',
  'add_payment_info',
  'purchase',
  'view_promotion',
  'select_promotion',
] as const;

export type EcommerceEventName = (typeof ECOMMERCE_EVENTS)[number];

export interface EcommerceItem {
  item_id: string;
  item_name: string;
  price?: number;
  quantity?: number;
  item_brand?: string;
  item_category?: string;
  item_category2?: string;
  item_category3?: string;
  item_variant?: string;
  item_list_id?: string;
  item_list_name?: string;
  index?: number;
  discount?: number;
  coupon?: string;
  affiliation?: string;
  location_id?: string;
}

export interface EcommerceData {
  items: EcommerceItem[];
  currency?: string;
  value?: number;
  transaction_id?: string;
  tax?: number;
  shipping?: number;
  coupon?: string;
  payment_type?: string;
  shipping_tier?: string;
  item_list_id?: string;
  item_list_name?: string;
  promotion_id?: string;
  promotion_name?: string;
  creative_name?: string;
  creative_slot?: string;
}

const ECOMMERCE_EVENT_SET = new Set<string>(ECOMMERCE_EVENTS);
const CHECKOUT_BACKUP_KEY = 'analytics_checkout_items';
const PURCHASE_KEY_PREFIX = 'analytics_purchase_';

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

function toNumber(value: unknown): number | undefined {
  if (value === undefined || value === null || value === '') return undefined;
  const n = typeof value === 'number' ? value : parseFloat(String(value).replace(/[^0-9.-]/g, ''));
  return Number.isFinite(n) ? n : undefined;
}

function cleanObject<T extends object>(obj: T): T {
  return Object.fromEntries(
    Object.entries(obj).filter(([, v]) => v !== undefined && v !== null && v !== '')
  ) as T;
}

function cleanItem(item: EcommerceItem): EcommerceItem {
  const quantity = Math.max(1, Math.round(toNumber(item.quantity) ?? 1));
  return cleanObject({
    ...item,
    item_id: String(item.item_id),
    item_name: String(item.item_name).replace(/\s+/g, ' ').trim().slice(0, 100),
    price: toNumber(item.price),
    discount: toNumber(item.discount),
    quantity,
  });
}

function itemsValue(items: EcommerceItem[]): number {
  return round2(items.reduce((sum, i) => sum + (i.price ?? 0) * (i.quantity ?? 1), 0));
}

/**
 * Push one GA4 e-commerce event. Use this directly from app code (SPA success
 * callbacks, server-confirmed add-to-cart, order confirmation) or let the
 * declarative data-ecommerce-* attributes call it for you.
 */
export function trackEcommerce(event: EcommerceEventName, data: EcommerceData): void {
  if (typeof window === 'undefined' || !data.items || data.items.length === 0) return;

  if (event === 'purchase') {
    if (!data.transaction_id) return; // purchase without an order id is never sent
    try {
      const key = PURCHASE_KEY_PREFIX + data.transaction_id;
      if (localStorage.getItem(key)) return; // reload / back-button protection
      localStorage.setItem(key, String(Date.now()));
    } catch {
      /* storage unavailable: still send once for this page view */
    }
  }

  const items = data.items.map(cleanItem);
  const ecommerce = cleanObject({
    ...data,
    currency: data.currency || config.currency,
    value: data.value !== undefined ? round2(data.value) : itemsValue(items),
    items,
  });

  if (!Array.isArray(window.dataLayer)) window.dataLayer = [];
  window.dataLayer.push({ ecommerce: null }); // clear the previous ecommerce object (GTM requirement)
  pushDataLayer({
    event,
    ecommerce,
    event_tier: event === 'purchase' ? '1_conversion' : '2_engagement',
  });
}

function parseJson<T>(raw: string | undefined): T | undefined {
  if (!raw) return undefined;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return undefined;
  }
}

function listContext(el: Element): Pick<EcommerceItem, 'item_list_id' | 'item_list_name'> {
  const list = el.closest<HTMLElement>('[data-ecommerce-list]');
  return parseJson(list?.dataset.ecommerceList) ?? {};
}

function itemIndex(card: HTMLElement): number | undefined {
  const list = card.closest('[data-ecommerce-list]');
  if (!list) return undefined;
  const cards = Array.from(list.querySelectorAll('[data-ecommerce-item]'));
  const i = cards.indexOf(card);
  return i >= 0 ? i + 1 : undefined;
}

/** Item JSON from the nearest [data-ecommerce-item], enriched with list context. */
function itemFromElement(el: Element): EcommerceItem | undefined {
  const card = el.closest<HTMLElement>('[data-ecommerce-item]');
  const item = parseJson<EcommerceItem>(card?.dataset.ecommerceItem);
  if (!card || !item || !item.item_id || !item.item_name) return undefined;
  return { ...listContext(card), index: itemIndex(card), ...item };
}

/** Selected variant values: any select / checked input marked data-ecommerce-variant. */
function selectedVariant(scope: Element | null): string | undefined {
  if (!scope) return undefined;
  const values = Array.from(
    scope.querySelectorAll<HTMLInputElement | HTMLSelectElement>(
      'select[data-ecommerce-variant], input[data-ecommerce-variant]:checked'
    )
  )
    .map((f) => f.value.trim())
    .filter(Boolean);
  return values.length ? values.join(' / ').slice(0, 100) : undefined;
}

function selectedQuantity(el: HTMLElement): number | undefined {
  const declared = toNumber(el.dataset.ecommerceQuantity);
  if (declared) return declared;
  const scope = el.closest('form, [data-ecommerce-item]');
  const input = scope?.querySelector<HTMLInputElement>('input[name="quantity"], [data-ecommerce-quantity-input]');
  return toNumber(input?.value);
}

/** All items inside the nearest [data-ecommerce-cart] container (cart page, drawer, checkout summary). */
function cartItems(scope: ParentNode = document): EcommerceItem[] {
  const cart =
    scope instanceof Element
      ? scope.closest('[data-ecommerce-cart]') ?? document.querySelector('[data-ecommerce-cart]')
      : document.querySelector('[data-ecommerce-cart]');
  if (!cart) return [];
  return Array.from(cart.querySelectorAll<HTMLElement>('[data-ecommerce-item]'))
    .map((row) => parseJson<EcommerceItem>(row.dataset.ecommerceItem))
    .filter((i): i is EcommerceItem => !!i && !!i.item_id && !!i.item_name);
}

function checkoutItems(scope: Element): EcommerceItem[] {
  const live = cartItems(scope);
  if (live.length) return live;
  try {
    return JSON.parse(sessionStorage.getItem(CHECKOUT_BACKUP_KEY) || '[]') as EcommerceItem[];
  } catch {
    return [];
  }
}

function backupCheckout(items: EcommerceItem[]): void {
  try {
    sessionStorage.setItem(CHECKOUT_BACKUP_KEY, JSON.stringify(items));
  } catch {
    /* ignore */
  }
}

function checkedValue(scope: Element | null, selector: string): string | undefined {
  const field = scope?.querySelector<HTMLInputElement | HTMLSelectElement>(selector);
  if (!field) return undefined;
  if (field instanceof HTMLInputElement && (field.type === 'radio' || field.type === 'checkbox')) {
    const checked = scope?.querySelector<HTMLInputElement>(`${selector}:checked`);
    return checked?.value || undefined;
  }
  return field.value || undefined;
}

function handleEcommerceClick(el: HTMLElement): void {
  const action = el.dataset.ecommerceAction as EcommerceEventName | undefined;
  if (!action || !ECOMMERCE_EVENT_SET.has(action)) return;

  switch (action) {
    case 'select_item':
    case 'add_to_wishlist':
    case 'remove_from_cart': {
      const item = itemFromElement(el);
      if (!item) return;
      const list = listContext(el);
      trackEcommerce(action, { items: [item], ...list });
      return;
    }
    case 'add_to_cart': {
      const item = itemFromElement(el);
      if (!item) return;
      const form = el.closest('form');
      trackEcommerce('add_to_cart', {
        items: [
          {
            ...item,
            quantity: selectedQuantity(el) ?? item.quantity ?? 1,
            item_variant: selectedVariant(form ?? el.closest('[data-ecommerce-item]')) ?? item.item_variant,
          },
        ],
      });
      return;
    }
    case 'begin_checkout':
    case 'view_cart': {
      const items = cartItems(el);
      if (action === 'begin_checkout') backupCheckout(items);
      trackEcommerce(action, { items });
      return;
    }
    case 'add_shipping_info': {
      const scope = el.closest('form') ?? document.body;
      trackEcommerce('add_shipping_info', {
        items: checkoutItems(el),
        shipping_tier: checkedValue(scope, '[data-ecommerce-shipping]'),
      });
      return;
    }
    case 'add_payment_info': {
      const scope = el.closest('form') ?? document.body;
      trackEcommerce('add_payment_info', {
        items: checkoutItems(el),
        payment_type: checkedValue(scope, '[data-ecommerce-payment]'),
      });
      return;
    }
    case 'select_promotion': {
      const promoEl = el.closest<HTMLElement>('[data-ecommerce-promotion]');
      const promo = parseJson<Omit<EcommerceData, 'items'> & { items?: EcommerceItem[] }>(
        promoEl?.dataset.ecommercePromotion
      );
      if (!promo) return;
      trackEcommerce('select_promotion', {
        ...promo,
        items: promo.items?.length ? promo.items : [{ item_id: promo.promotion_id ?? 'promotion', item_name: promo.promotion_name ?? 'promotion' }],
      });
      return;
    }
    default:
      return;
  }
}

/* Page-level data: <script type="application/json" data-ecommerce-page>{...}</script> */
const processedPageData = new WeakSet<Element>();

function processPageData(): void {
  document.querySelectorAll<HTMLScriptElement>('script[data-ecommerce-page]').forEach((script) => {
    if (processedPageData.has(script)) return;
    processedPageData.add(script);
    const data = parseJson<EcommerceData & { event: EcommerceEventName }>(script.textContent ?? undefined);
    if (!data || !ECOMMERCE_EVENT_SET.has(data.event)) return;
    const { event, ...rest } = data;
    if (event === 'begin_checkout') backupCheckout(rest.items);
    if (event === 'purchase') {
      try {
        sessionStorage.removeItem(CHECKOUT_BACKUP_KEY);
      } catch {
        /* ignore */
      }
    }
    trackEcommerce(event, rest);
  });
}

/* Impressions: product cards inside [data-ecommerce-list], promotions [data-ecommerce-promotion] */
const seenImpressions = new WeakSet<Element>();
const observedImpressions = new WeakSet<Element>();
const pendingLists = new Map<string, { list: Pick<EcommerceItem, 'item_list_id' | 'item_list_name'>; items: EcommerceItem[] }>();
let impressionTimer: number | undefined;
let impressionObserver: IntersectionObserver | undefined;

function flushImpressions(): void {
  impressionTimer = undefined;
  pendingLists.forEach(({ list, items }) => {
    for (let i = 0; i < items.length; i += 20) {
      trackEcommerce('view_item_list', { ...list, items: items.slice(i, i + 20) });
    }
  });
  pendingLists.clear();
}

function onImpression(entries: IntersectionObserverEntry[]): void {
  for (const entry of entries) {
    if (!entry.isIntersecting || seenImpressions.has(entry.target)) continue;
    seenImpressions.add(entry.target);
    impressionObserver?.unobserve(entry.target);
    const el = entry.target as HTMLElement;

    if (el.dataset.ecommercePromotion) {
      const promo = parseJson<Omit<EcommerceData, 'items'> & { items?: EcommerceItem[] }>(el.dataset.ecommercePromotion);
      if (promo) {
        trackEcommerce('view_promotion', {
          ...promo,
          items: promo.items?.length ? promo.items : [{ item_id: promo.promotion_id ?? 'promotion', item_name: promo.promotion_name ?? 'promotion' }],
        });
      }
      continue;
    }

    const item = itemFromElement(el);
    if (!item) continue;
    const list = listContext(el);
    const key = list.item_list_id || list.item_list_name || 'default';
    const bucket = pendingLists.get(key) ?? { list, items: [] };
    bucket.items.push(item);
    pendingLists.set(key, bucket);
  }
  if (pendingLists.size && impressionTimer === undefined) {
    impressionTimer = window.setTimeout(flushImpressions, 1000);
  }
}

function observeImpressions(): void {
  if (!impressionObserver) return;
  document
    .querySelectorAll('[data-ecommerce-list] [data-ecommerce-item], [data-ecommerce-promotion]')
    .forEach((el) => {
      if (observedImpressions.has(el)) return;
      observedImpressions.add(el);
      impressionObserver?.observe(el);
    });
}

/* ───────────────────── extended content interactions ───────────────────── */

/** data-track-action values that this module reports as content_interaction. */
export const EXTENDED_CONTENT_ACTIONS = new Set([
  'tab_click',
  'carousel_click',
  'image_click',
  'video_click',
  'cart_click',
  'article_click',
  'news_click',
  'tag_click',
  'filter_click',
  'sort_click',
  'variant_select',
  'back_to_top',
  'share_click',
  'map_click',
  'store_location_click',
  'download_click',
  'compare_click',
  'quick_view_click',
  'size_guide_click',
]);

const DOWNLOAD_EXTENSIONS = /\.(pdf|docx?|xlsx?|pptx?|csv|txt|zip|rar|7z|dmg|exe|mp3|mp4|mov|epub)$/i;

function fileExtension(anchor: HTMLAnchorElement): string | undefined {
  try {
    const path = new URL(anchor.href, window.location.href).pathname;
    const m = path.match(DOWNLOAD_EXTENSIONS);
    return m ? m[1].toLowerCase() : undefined;
  } catch {
    return undefined;
  }
}

function safeAssetPath(src: string | null | undefined): string | undefined {
  if (!src) return undefined;
  try {
    const url = new URL(src, window.location.href);
    return url.protocol === 'http:' || url.protocol === 'https:' ? `${url.origin}${url.pathname}` : undefined;
  } catch {
    return undefined;
  }
}

function carouselDirection(el: HTMLElement): string | undefined {
  const declared = el.dataset.trackDirection;
  if (declared) return declared;
  const hint = `${el.getAttribute('aria-label') || ''} ${el.className || ''}`.toLowerCase();
  if (/prev|back|left/.test(hint)) return 'previous';
  if (/next|forward|right/.test(hint)) return 'next';
  if (el.closest('[role="tablist"], .dots, [class*="pagination"], [class*="bullet"]')) return 'dot';
  return undefined;
}

function interactionStatus(el: HTMLElement): string | undefined {
  if (el.hasAttribute('aria-expanded')) return el.getAttribute('aria-expanded') === 'true' ? 'open' : 'close';
  if (el.hasAttribute('aria-pressed')) return el.getAttribute('aria-pressed') === 'true' ? 'on' : 'off';
  if (el.hasAttribute('aria-selected')) return el.getAttribute('aria-selected') === 'true' ? 'selected' : 'unselected';
  return undefined;
}

function reportExtended(el: HTMLElement, action: string, extra: Params = {}): void {
  // Run after the component's own click handler so aria-expanded / aria-selected
  // reflect the NEW state (capture listeners run before React/jQuery handlers).
  window.setTimeout(() => {
    trackAnalyticsEvent('content_interaction', {
      ...contextParams(el),
      interaction_type: action,
      click_text: normalizedText(
        el.dataset.trackText || el.getAttribute('aria-label') || el.textContent,
        componentName(el) || action
      ),
      event_section: eventSection(el),
      component_name: componentName(el),
      component_type: el.tagName.toLowerCase(),
      interaction_status: interactionStatus(el),
      event_tier: '2_engagement',
      ...extra,
    });
  }, 0);
}

function handleExtendedClick(event: MouseEvent): void {
  const target = event.target instanceof Element ? event.target : null;
  if (!target) return;

  // 1) E-commerce actions (do not suppress the core content/navigation event).
  const ecomEl = target.closest<HTMLElement>('[data-ecommerce-action]');
  if (ecomEl && !ecomEl.matches(':disabled, [aria-disabled="true"]')) handleEcommerceClick(ecomEl);

  // 2) Declared extended content interactions.
  const declared = target.closest<HTMLElement>('[data-track-action]');
  const action = declared?.dataset.trackAction;
  if (declared && action && EXTENDED_CONTENT_ACTIONS.has(action)) {
    if (declared.matches(':disabled, [aria-disabled="true"]')) return;
    const extra: Params = {};
    if (action === 'carousel_click') extra.carousel_direction = carouselDirection(declared);
    if (action === 'image_click') {
      const img = declared instanceof HTMLImageElement ? declared : declared.querySelector('img');
      extra.image_url = safeAssetPath(img?.currentSrc || img?.getAttribute('src'));
      if (!declared.dataset.trackText && img?.alt) extra.click_text = normalizedText(img.alt, 'image');
    }
    if (declared instanceof HTMLAnchorElement) {
      extra.link_target = safeLinkTarget(declared);
      extra.file_extension = fileExtension(declared);
    }
    reportExtended(declared, action, extra);
    markAnalyticsHandled(event);
    return;
  }

  // 3) Automatic download detection (any link to a file, or with the download attribute).
  const anchor = target.closest<HTMLAnchorElement>('a[href]');
  if (anchor) {
    const ext = fileExtension(anchor);
    if (ext || anchor.hasAttribute('download')) {
      reportExtended(anchor, 'download_click', {
        link_target: safeLinkTarget(anchor),
        file_extension: ext,
        file_name: (() => {
          try {
            return new URL(anchor.href, window.location.href).pathname.split('/').pop() || undefined;
          } catch {
            return undefined;
          }
        })(),
      });
      markAnalyticsHandled(event);
    }
  }
}

/* ───────────────────────── YouTube + Vimeo video ───────────────────────── */

interface YTPlayer {
  getCurrentTime(): number;
  getDuration(): number;
}
interface YTNamespace {
  Player: new (
    el: HTMLIFrameElement,
    opts: { events: { onStateChange: (e: { data: number; target: YTPlayer }) => void } }
  ) => YTPlayer;
}
interface VimeoTimingEvent {
  seconds: number;
  percent: number;
  duration: number;
}
interface VimeoPlayer {
  on(event: 'play' | 'ended' | 'timeupdate', cb: (data: VimeoTimingEvent) => void): void;
  getVideoTitle(): Promise<string>;
}
interface VimeoNamespace {
  Player: new (el: HTMLIFrameElement) => VimeoPlayer;
}
declare global {
  interface Window {
    YT?: YTNamespace;
    Vimeo?: VimeoNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

const VIDEO_MILESTONES = [25, 50, 75, 90];
const trackedFrames = new WeakSet<HTMLIFrameElement>();
const pendingYouTube: HTMLIFrameElement[] = [];
const pendingVimeo: HTMLIFrameElement[] = [];
let youTubeApiRequested = false;
let vimeoApiRequested = false;

function loadScript(src: string, onload?: () => void): void {
  const s = document.createElement('script');
  s.src = src;
  s.async = true;
  if (onload) s.addEventListener('load', onload);
  document.head.appendChild(s);
}

function videoParams(frame: HTMLIFrameElement, provider: string, title: string, duration?: number): Params {
  const name = normalizedText(frame.dataset.trackLabel || title || frame.title, 'video');
  return {
    ...contextParams(frame),
    click_text: name,
    media_title: name,
    video_title: name,
    video_provider: provider,
    video_url: safeAssetPath(frame.src),
    media_duration: duration && Number.isFinite(duration) ? Math.round(duration) : undefined,
    event_section: eventSection(frame),
    component_name: componentName(frame),
    component_type: 'video',
  };
}

function pushVideo(params: Params, type: 'media_play' | 'video_progress' | 'video_complete', percent?: number): void {
  trackAnalyticsEvent('content_interaction', {
    ...params,
    click_text: String(params.click_text),
    event_section: String(params.event_section),
    interaction_type: type,
    media_action: type === 'media_play' ? 'play' : type === 'video_progress' ? 'progress' : 'complete',
    video_percent: percent,
    event_tier: type === 'video_progress' ? '3_diagnostic' : '2_engagement',
  });
}

function milestoneCheck(seen: Set<number>, percent: number, params: Params): void {
  for (const m of VIDEO_MILESTONES) {
    if (percent >= m && !seen.has(m)) {
      seen.add(m);
      pushVideo(params, 'video_progress', m);
    }
  }
}

function attachYouTube(frame: HTMLIFrameElement): void {
  const YT = window.YT;
  if (!YT) return;
  const seen = new Set<number>();
  let timer: number | undefined;
  const title = frame.title || 'youtube video';
  new YT.Player(frame, {
    events: {
      onStateChange: ({ data, target }) => {
        const params = videoParams(frame, 'youtube', title, target.getDuration());
        if (data === 1) {
          pushVideo(params, 'media_play');
          window.clearInterval(timer);
          timer = window.setInterval(() => {
            const d = target.getDuration();
            if (d > 0) milestoneCheck(seen, (target.getCurrentTime() / d) * 100, params);
          }, 1000);
        } else if (data === 2) {
          window.clearInterval(timer);
        } else if (data === 0) {
          window.clearInterval(timer);
          pushVideo(params, 'video_complete', 100);
        }
      },
    },
  });
}

function prepareYouTube(frame: HTMLIFrameElement): void {
  try {
    const url = new URL(frame.src);
    if (url.searchParams.get('enablejsapi') !== '1') {
      url.searchParams.set('enablejsapi', '1');
      url.searchParams.set('origin', window.location.origin);
      frame.src = url.toString(); // reloads the embed once, before playback
    }
  } catch {
    return;
  }
  if (window.YT?.Player) {
    attachYouTube(frame);
    return;
  }
  pendingYouTube.push(frame);
  if (youTubeApiRequested) return;
  youTubeApiRequested = true;
  const previous = window.onYouTubeIframeAPIReady;
  window.onYouTubeIframeAPIReady = () => {
    previous?.();
    pendingYouTube.splice(0).forEach(attachYouTube);
  };
  loadScript('https://www.youtube.com/iframe_api');
}

function attachVimeo(frame: HTMLIFrameElement): void {
  const Vimeo = window.Vimeo;
  if (!Vimeo) return;
  const player = new Vimeo.Player(frame);
  const seen = new Set<number>();
  let title = frame.title || 'vimeo video';
  player.getVideoTitle().then((t) => (title = t || title)).catch(() => undefined);
  player.on('play', (d) => pushVideo(videoParams(frame, 'vimeo', title, d.duration), 'media_play'));
  player.on('timeupdate', (d) => milestoneCheck(seen, d.percent * 100, videoParams(frame, 'vimeo', title, d.duration)));
  player.on('ended', (d) => pushVideo(videoParams(frame, 'vimeo', title, d.duration), 'video_complete', 100));
}

function prepareVimeo(frame: HTMLIFrameElement): void {
  if (window.Vimeo?.Player) {
    attachVimeo(frame);
    return;
  }
  pendingVimeo.push(frame);
  if (vimeoApiRequested) return;
  vimeoApiRequested = true;
  loadScript('https://player.vimeo.com/api/player.js', () => pendingVimeo.splice(0).forEach(attachVimeo));
}

function scanVideos(): void {
  document.querySelectorAll<HTMLIFrameElement>('iframe[src]').forEach((frame) => {
    if (trackedFrames.has(frame) || frame.dataset.trackIgnore !== undefined) return;
    const src = frame.getAttribute('src') || '';
    if (/youtube(-nocookie)?\.com\/embed\//i.test(src)) {
      trackedFrames.add(frame);
      prepareYouTube(frame);
    } else if (/player\.vimeo\.com\/video\//i.test(src)) {
      trackedFrames.add(frame);
      prepareVimeo(frame);
    }
  });
}

/* ───────────────────────────── account outcomes ──────────────────────────── */

export type AccountAction = 'login' | 'logout' | 'register' | 'password_reset' | 'profile_update';

const ACCOUNT_PENDING_KEY = 'analytics_account_pending';

/** Report an account form outcome (call directly from SPA / AJAX code). */
export function trackAccountResult(
  action: AccountAction,
  response: 'successful' | 'failure',
  section = 'account'
): void {
  trackAnalyticsEvent('user_interaction', {
    interaction_type: action === 'register' ? 'registration' : action === 'profile_update' ? 'profile' : 'authentication',
    account_action: action,
    interaction_response: response,
    event_section: section,
    event_tier: action === 'register' && response === 'successful' ? '1_conversion' : '2_engagement',
  });
  if (response === 'failure') {
    trackAnalyticsEvent('error_interaction', {
      interaction_type: 'form_error',
      error_name: `${action}_failed`,
      error_type: 'account_error',
      event_section: section,
      event_tier: '3_diagnostic',
    });
  }
}

function handleAccountSubmit(event: Event): void {
  const form = event.target instanceof HTMLFormElement ? event.target : null;
  const action = form?.dataset.accountAction as AccountAction | undefined;
  if (!form || !action) return;
  try {
    sessionStorage.setItem(ACCOUNT_PENDING_KEY, JSON.stringify({ action, section: eventSection(form), ts: Date.now() }));
  } catch {
    /* ignore */
  }
}

/** After a full-page form post, decide success/failure from the next page. */
function resolvePendingAccount(): void {
  let pending: { action: AccountAction; section: string; ts: number } | undefined;
  try {
    pending = JSON.parse(sessionStorage.getItem(ACCOUNT_PENDING_KEY) || 'null') ?? undefined;
    sessionStorage.removeItem(ACCOUNT_PENDING_KEY);
  } catch {
    return;
  }
  if (!pending || Date.now() - pending.ts > 30000) return;
  const failed = !!document.querySelector(config.accountErrorSelector);
  trackAccountResult(pending.action, failed ? 'failure' : 'successful', pending.section);
}

/* ─────────────────────────── form qualifiers ─────────────────────────── */

/**
 * Non-personal categorical answers to attach to form events, e.g.
 * <select name="make" data-track-value="cart_make">. Only selects, radios and
 * checkboxes are read — free-text inputs are ignored by design.
 * Usage: trackLeadFormResult(FORM, 'successful', collectFormQualifiers(formEl))
 */
export function collectFormQualifiers(form: HTMLFormElement): Params {
  const params: Params = {};
  form.querySelectorAll<HTMLSelectElement | HTMLInputElement>('[data-track-value]').forEach((field) => {
    const key = field.dataset.trackValue;
    if (!key) return;
    if (field instanceof HTMLSelectElement) {
      if (field.value) params[key] = field.value.toLowerCase().slice(0, 100);
    } else if ((field.type === 'radio' || field.type === 'checkbox') && field.checked) {
      params[key] = field.value.toLowerCase().slice(0, 100);
    }
  });
  return params;
}

/* ─────────────────────────────── bootstrap ─────────────────────────────── */

let extendedInit = false;

export function initExtendedTracking(options: ExtendedTrackingConfig = {}): (() => void) | undefined {
  if (typeof window === 'undefined' || extendedInit) return undefined;
  extendedInit = true;
  Object.assign(config, options);

  impressionObserver =
    'IntersectionObserver' in window
      ? new IntersectionObserver(onImpression, { threshold: config.impressionThreshold })
      : undefined;

  const scan = () => {
    processPageData();
    observeImpressions();
    scanVideos();
  };
  let scheduled = false;
  const domObserver = new MutationObserver(() => {
    if (scheduled) return;
    scheduled = true;
    window.setTimeout(() => {
      scheduled = false;
      scan();
    }, 250);
  });

  document.addEventListener('click', handleExtendedClick, true); // capture: runs before track.ts
  document.addEventListener('submit', handleAccountSubmit, true);
  domObserver.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] });

  resolvePendingAccount();
  scan();

  return () => {
    document.removeEventListener('click', handleExtendedClick, true);
    document.removeEventListener('submit', handleAccountSubmit, true);
    domObserver.disconnect();
    impressionObserver?.disconnect();
    if (impressionTimer !== undefined) window.clearTimeout(impressionTimer);
    flushImpressions();
    extendedInit = false;
  };
}
