// No analytics provider is wired into this repo yet. Events are logged to
// the console so a future provider (GA4, Meta Pixel, CRM, ...) can be
// plugged in without touching call sites. Never pass personal form values.
export type AnalyticsEvent =
  | 'hero_primary_cta_click'
  | 'consultation_cta_click'
  | 'video_play'
  | 'faq_open'
  | 'form_start'
  | 'form_submit_success'
  | 'form_submit_error';

export function track(event: AnalyticsEvent, payload?: Record<string, string | number | boolean>) {
  if (import.meta.env.DEV) {
    // eslint-disable-next-line no-console
    console.info('[analytics]', event, payload ?? {});
  }
}
