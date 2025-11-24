# Asmita Sonavane – Portfolio

Next.js + TypeScript + Tailwind CSS portfolio for Asmita Sonavane (AI/ML & systems engineer).

## Tech stack

- Next.js 14 (App Router)
- React 18
- TypeScript
- Tailwind CSS
- Lucide icons
- Nodemailer (for contact form email)

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000 in your browser.

## Contact form email (Nodemailer)

The contact form posts to `/api/contact` and uses Nodemailer. To enable email sending, set the following environment variables (locally in `.env.local` and on Vercel in project settings):

- `SMTP_HOST` – your SMTP host (e.g. smtp.gmail.com or provider-specific)
- `SMTP_PORT` – e.g. 587 for TLS
- `SMTP_USER` – SMTP username
- `SMTP_PASS` – SMTP password or app-specific password
- `CONTACT_TO_EMAIL` – destination inbox (e.g. `as20428@nyu.edu`)

Example `.env.local`:

```bash
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=your-user@example.com
SMTP_PASS=your-password
CONTACT_TO_EMAIL=as20428@nyu.edu
```

Without these set, the API will return an error for sending email so you know configuration is missing.

## Resume

Place your PDF resume at:

```text
public/Asmita_Sonavane_Resume.pdf
```

The hero "Download resume" button links to this file.

## Deploying on Vercel

1. Push this folder to a GitHub repo.
2. Go to Vercel, import the repo.
3. Set the environment variables under **Settings → Environment Variables**.
4. Deploy.

Vercel will detect Next.js automatically and set up the build.
