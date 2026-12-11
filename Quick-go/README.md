# Quick Go

Quick Go is a React and Vite storefront. Firebase Authentication handles email/password account creation, sign-in, and password reset.

## Firebase Authentication setup

The Firebase web app configuration is in `src/firebase.js`. Firebase web configuration is public; enforce access to application data with Firebase security rules rather than relying on client-side checks.

In the Firebase Console:

1. Enable **Email/Password** under **Authentication → Sign-in method**.
2. Add `quick-go-alpha.vercel.app` and any production custom domain under **Authentication → Settings → Authorized domains**. Keep `localhost` enabled for local development.

Accounts previously created in browser local storage are not Firebase Auth accounts and must be created again.

Firestore is not connected by the current login flow.

## Development

```sh
npm ci
npm run dev
```

Run `npm run build` and `npm run lint` before deployment.
