# S S Furniture Showroom

A responsive showroom website built with React 18, Vite, TypeScript, Tailwind CSS, Framer Motion, React Router, React Hook Form and EmailJS.

## Run locally

```sh
npm install
npm run dev
```

Create a `.env` file from `.env.example` to configure the enquiry and contact actions:

| Variable | Purpose |
| --- | --- |
| `VITE_EMAILJS_SERVICE_ID` | EmailJS service used to receive enquiries |
| `VITE_EMAILJS_TEMPLATE_ID` | EmailJS template ID |
| `VITE_EMAILJS_PUBLIC_KEY` | EmailJS public key |
| `VITE_WHATSAPP_NUMBER` | Business WhatsApp number, including country code (digits only recommended) |
| `VITE_BUSINESS_PHONE` | Business phone number for the call button |

The website defaults to `+919330844862` for WhatsApp and call actions.

The EmailJS template should accept `from_name`, `phone`, `reply_to`, `requirement`, and `message`. The form reports a setup/send error if EmailJS is not configured or a send fails.

Without a WhatsApp number, the WhatsApp links open a prefilled message without selecting a recipient. The call button remains disabled until `VITE_BUSINESS_PHONE` is set.

## Production

```sh
npm run build
npm run preview
```

The testimonial carousel currently contains clearly labelled illustrative sample content. Replace it with verified customer feedback before publishing. Replace remote Unsplash image URLs with approved business photography when available.
