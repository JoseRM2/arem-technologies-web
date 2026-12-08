export const PHONE_RAW = "525667553250";
export const PHONE_DISPLAY = "+52 56 6755 3250";
export const TEL_HREF = `tel:+${PHONE_RAW}`;
export const SITE_URL = "https://www.aremtech.com.mx";

export function getWhatsAppUrl(message?: string): string {
  const defaultMessage =
    "Hola, me interesa conocer más sobre las soluciones y productos de AREM Technologies.";
  return `https://wa.me/${PHONE_RAW}?text=${encodeURIComponent(message || defaultMessage)}`;
}
