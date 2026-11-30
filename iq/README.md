# ReasonIQ: online reasoning / IQ-estimate test

Static site (no build step). Open `index.html` or serve the folder.

## Files
- `config.js`: brand name, price, time limit, Stripe link, paywall on/off
- `questions.js`: the 27 original questions (matrix puzzles are drawn as SVG)
- `app.js`: test flow, timer, scoring, result and certificate
- `style.css`: styling, including the printable certificate

## Taking payments (Stripe Payment Link)
1. Create a product in Stripe and a **Payment Link** for it.
2. Under the link's "After payment" setting, redirect to `https://YOUR-DOMAIN/iq/?unlock=YOUR_UNLOCK_CODE`.
3. Paste the link into `stripePaymentLink` and set `unlockCode` in `config.js`.

**Limitation:** the unlock check runs in the browser, so a technical user can get around it.
That is fine for testing demand. Before scaling, move the check to a server: Stripe Checkout
plus a small serverless function that checks the session and returns the report.

## Scoring
The IQ figure is a **provisional estimate**. It is not based on real norms: it assumes adults
average ~55% correct (SD 18%). Once real users take the test, collect their raw scores and
recalibrate `estimateIQ()` in `app.js`. Keep the "estimate / not a clinical assessment" wording.
In the EU, consumer-protection law forbids claiming a "certified" or "official" IQ.
