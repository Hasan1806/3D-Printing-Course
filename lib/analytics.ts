export type AnalyticsEventName =
  | "hero_cta_click"
  | "nav_cta_click"
  | "curriculum_module_toggle"
  | "enrollment_section_view"
  | "checkout_cta_click"
  | "material_tab_select";

export interface AnalyticsPayload {
  label?: string;
  section?: string;
  metadata?: Record<string, string | number | boolean>;
}

/**
 * Lightweight, privacy-safe analytics dispatcher.
 * Third-party pixels remain inactive until explicitly configured and consented.
 */
export function trackEvent(
  eventName: AnalyticsEventName,
  payload?: AnalyticsPayload
): void {
  if (typeof window === "undefined") return;

  window.dispatchEvent(
    new CustomEvent("mtf:analytics", {
      detail: {
        event: eventName,
        timestamp: Date.now(),
        ...payload,
      },
    })
  );
}
