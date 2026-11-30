// Contact details and form settings used across the site.
// The Web3Forms access key is designed to be public (it only
// allows sending submissions to the inbox it was created for).

export const WEB3FORMS_ACCESS_KEY =
  "7ba2ddd2-7a96-48b5-9e94-eab5bfaf862a";

export const CONTACT_EMAIL = "nasrulhakimi1009@gmail.com";

// International format without "+" or spaces (Malaysia = 60)
export const WHATSAPP_NUMBER = "60179902170";
export const TELEGRAM_NUMBER = "60142132404";

export const whatsappLink = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    message
  )}`;

export const telegramLink = () =>
  `https://t.me/+${TELEGRAM_NUMBER}`;

export const emailLink = (subject) =>
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    subject
  )}`;
