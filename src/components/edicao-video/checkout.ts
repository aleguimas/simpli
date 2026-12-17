import { pushToDataLayer } from "@/components/GoogleTagManager";
import { getCheckoutUrl } from "@/data/edicaoVideoIA";

// Parâmetros de campanha repassados ao checkout, para que a venda registrada
// na Ticto mostre de qual anúncio a pessoa veio.
export const CAMPAIGN_PARAMS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "src",
  "sck",
  "ttclid",
  "fbclid",
  "gclid",
];

export const getTrackedCheckoutUrl = () => {
  const base = getCheckoutUrl();
  if (typeof window === "undefined") return base;

  const incoming = new URLSearchParams(window.location.search);
  const url = new URL(base);
  CAMPAIGN_PARAMS.forEach((key) => {
    const value = incoming.get(key);
    if (value) url.searchParams.set(key, value);
  });
  return url.toString();
};

// Evento consumido no GTM pela tag "GA4 - begin_checkout".
export const trackCheckoutClick = (location: string) => {
  pushToDataLayer({
    event: "edicao_video_ia_checkout_click",
    click_location: location,
    value: 47,
    currency: "BRL",
  });
};
