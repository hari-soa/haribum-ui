# Haribum shared albums

Haribum is a responsive React and Tailwind frontend for private shared photo and video albums. It uses the Haribum API for authentication, usernames, albums, invitations, media uploads, and live album events.

## Local development

1. Install Node.js 20 or later.
2. Copy `.env.example` to `.env.local`.
3. Set `VITE_API_BASE_URL` to the backend URL. The local default is `http://localhost:3000`.
4. Add provider credentials as described below, then run `npm install` and `npm run dev`.

The UI shows the API connection error when the backend is unavailable. Access tokens are stored in browser local storage so a user can return on the same device; sign in again on another device to retrieve their account data.

## Identity providers

Google sign-in requires a Google OAuth web client ID in `VITE_GOOGLE_CLIENT_ID`. Apple sign-in requires a Sign in with Apple service ID in `VITE_APPLE_CLIENT_ID` and an allowed callback URL in `VITE_APPLE_REDIRECT_URI`. The provider buttons stay unavailable until their client IDs are configured. The frontend sends the provider identity token to `POST /auth/google` or `POST /auth/apple`; it does not simulate or bypass provider authentication.

## API

The frontend expects the backend contract for `/auth`, `/albums`, `/invitations`, and `/albums/{album_id}/media` described by the API implementation. Authenticated requests use a bearer token. Album live updates use an authenticated Server-Sent Events stream from `/albums/{album_id}/events`. Media uploads are sent as multipart form data with a `file` field.

## Project structure

- `src/pages`: one file per page.
- `src/components`: reusable parts, grouped as `layout`, `modals` and `common`.
- `src/styles`: one JavaScript file per page or component. Each exports Tailwind class strings as `UPPER_SNAKE_CASE` constants, plus `theme_styles.js` for the theme tokens.
- `src/services`: API calls. `src/context`: React context. `src/utils`: small helpers.

Files use `snake_case` names, and functions are written as `const` arrow functions.

## Themes

The light theme is the default; its tokens live in `src/styles/theme_styles.js` and are applied by the theme provider. Users can switch between light and dark mode and choose a coral, lavender, mint, or blue accent. Theme preferences are stored locally in the browser.
