/**
 * Google Ads measurement.
 *
 * The Google tag is loaded site-wide in app/layout.tsx. The one conversion we
 * report is a successfully submitted inquiry, fired from the contact form only
 * after the server accepts it. Nothing from the form itself is sent to Google.
 */
export const GOOGLE_ADS_ID = "AW-18610234607";

/** Conversion action "Inquiry form submitted" (Submit lead form). */
const INQUIRY_CONVERSION = `${GOOGLE_ADS_ID}/AyBeCOOWisQdEO_JhqpF`;

type Gtag = (...args: unknown[]) => void;

export function trackInquiryConversion() {
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  if (typeof gtag === "function") {
    gtag("event", "conversion", { send_to: INQUIRY_CONVERSION });
  }
}
