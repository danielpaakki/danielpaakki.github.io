// ---- Business settings: edit these ----
const CONFIG = {
  brand: 'ReasonIQ',
  timeLimitMinutes: 25,
  // Set to true to put the full report behind a payment.
  paywallEnabled: true,
  price: '€4.99',
  // Create a Stripe Payment Link (dashboard.stripe.com → Payment Links) and paste it here.
  // In the link's settings, set "After payment" → redirect to: https://YOUR-DOMAIN/iq/?unlock=<unlockCode>
  stripePaymentLink: '',
  // Change this to your own random string. NOTE: client-side only; see README.md.
  unlockCode: 'change-me-7f3k9q',
};
