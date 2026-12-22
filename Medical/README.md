# Keystone Health Revenue website

React, TypeScript and Vite.

## See it on your computer
1. Install Node.js (LTS).
2. In this folder run `npm install`, then `npm run dev`, and open the address it prints.

## Put it online
1. Run `npm run build`. This creates a `dist` folder (one is already included).
2. Easiest host: open https://app.netlify.com/drop and drag the `dist` folder in. Vercel also works with this project as it is.
3. Connect your domain in the host's settings.

After changing `.env` or any file in `src`, run `npm run build` again and upload the new `dist`.

## Before you go live
- **Receive inquiries.** Create a form at a form service (for example formspree.io) and paste its address after `VITE_FORM_ENDPOINT=` in `.env`. Until then the contact form opens the visitor's own email app.
- **Email and domain.** `info@keystonehealthrevenue.com` only works after you buy the domain and set up a mailbox on it. Then change the web address in `.env`.
- **Claims.** "HIPAA-aligned" describes an approach, not a certification. Confirm your safeguards and have the wording reviewed.
- **Privacy policy.** `src/pages/PrivacyPage.tsx` is a draft. Have it reviewed, and check it matches what you really do.

## Where things are
- `src/data/site.ts`: business name, email, phone, hours, address and social links (empty ones stay hidden)
- `src/data/locations.ts`, `specialties.ts`, `faqs.ts`: the states, specialties and questions shown on the site, in the footer and in the chat
- `src/components/ChatWidget.tsx`: the automated chat
- `src/data/services.ts`: service names and descriptions
- `src/data/photos.ts`: every photo. Swap in your own by setting `src: '/my-photo.jpg'` and putting the file in `public`.
- `src/index.css`: colours are the first lines of the file
- `src/components/ClaimJourney.tsx`: the scrolling claim story

Photos are from Unsplash (free for commercial use): Vitaly Gariev, Accuray and Nappy.
