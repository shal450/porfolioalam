This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Firebase authentication

The sign-in, account creation, and password reset forms use Firebase Authentication's email/password provider.

1. Create a Firebase project, enable **Email/Password** under Authentication → Sign-in method, and enable email-enumeration protection.
2. Add `localhost` and your deployed domain under Authentication → Settings → Authorized domains.
3. Copy `.env.example` to `.env.local` and set `FIREBASE_WEB_API_KEY` to the Web API key from your Firebase project settings, plus `ADMIN_EMAIL` to the address that should reach the admin dashboard.
4. Restart the development server. The forms are available at `/connexion`, `/inscription`, and `/mot-de-passe-oublie`.

The API key is read by server routes, and the Firebase refresh token is stored in an HTTP-only cookie. Password reset links are sent by Firebase.

## Admin dashboard

`/tableau-de-bord` is reserved for administrators. An account is an administrator when its e-mail matches `ADMIN_EMAIL` (comma-separated list allowed). Non-admins are redirected to the public site, and the dashboard link only appears for admins in the account area. Create the account first with `/inscription` using that address, then sign in at `/connexion`.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
