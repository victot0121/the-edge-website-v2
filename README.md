# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

## Auth API integration

The auth API is split into a shared request client and role-specific auth modules:

- `src/api/client.ts` is the one place that builds HTTP requests and decides the API base URL.
- `src/api/studentAuth.ts` is the one place that maps app values to the backend's request fields.
- `src/api/tutorAuth.ts` maps tutor requests to the matching tutor endpoints.
- `src/auth/useStudentAuth.ts` is a Zustand store exposed as a custom hook. Screens share its loading state, student session, and auth actions.
- `src/auth/useTutorAuth.ts` tracks the tutor verification email and login session.

The API base URL defaults to the supplied Supabase Functions URL (local development uses the Vite proxy to that same URL). Configure `VITE_SUPABASE_ANON_KEY` with the publishable/anon key; the API client sends it as `apikey` and never uses a service-role key. Endpoint paths for both student and tutor auth are listed in `src/api/client.ts`; request bodies are listed in `src/api/studentAuth.ts`. Signup sends `firstName`, `lastName`, `email`, `phoneNumber`, `password`, `confirmPassword`, and `termsAccepted`; login sends `email` and `password`; verification sends `email` and `code`. Password reset verifies the six-digit code first, then sends `password` and `confirmPassword` with the recovery session's bearer token. Keep request field mappings in `studentAuth.ts`, not in individual screens.

Tutor signup proceeds through `/tutor-signup`, `/Tutorverify`, and `/TutorVerifySucesspage` (the success page is shown only after verification succeeds), then `/Tutorlogin`. Tutor signup and login Google buttons request `/auth/tutor-google` and navigate to the returned URL.

The tutor list/detail GET helpers are in `src/api/tutors.ts`. They can be used by future tutor-search pages without putting URLs in the UI.

### A small example to reuse

Think of the API client as the phone number for the server, the API module as the translator, and the custom hook as a shared backpack that screens can use. A screen should ask the hook to do the job; it should not build a URL itself.

```tsx
// 1. Add one typed function in the API module. This is the translator:
export function loadMyThing() {
  return apiRequest<MyThing>("/my-things");
}

// 2. Put shared data and the async action in a Zustand store.
// 3. Export a custom hook so a page can ask for just the part it needs:
const loadThing = useMyStore((state) => state.loadThing);
const isLoading = useMyStore((state) => state.isLoading);

// 4. In the page, disable the button while the shared action is working:
<button disabled={isLoading} onClick={() => void loadThing()}>
  {isLoading ? "Loading..." : "Load"}
</button>
```

The student forms check common mistakes before sending (empty names, invalid email, incomplete phone number, short or mismatched passwords, missing verification digits, and missing reset code). They also show backend/network errors and disable their submit buttons while a request is running.

The access token is kept in `sessionStorage` (through Zustand persist), so it goes away when the browser tab session ends. The API client sends it as a Bearer token. The backend must allow the deployed website's origin and the `Authorization` and `Content-Type` headers in CORS. Google login is not shown because no Google-auth endpoint was supplied.

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```
