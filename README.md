# Rajivarthini R J Portfolio

Personal portfolio for Rajivarthini R J, built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production checks

```bash
npm run lint
npm run build
```

## Contact delivery

The contact form uses a server-side Resend route at `/api/contact`. Copy `.env.example` to `.env.local` and provide:

- `RESEND_API_KEY`: a Resend API key.
- `RESEND_FROM_EMAIL`: a sender address from a verified Resend domain.

Never commit `.env.local` or expose the API key in frontend code.
