# Rick and Morty Explorer

Rick and Morty Explorer is an Expo and React Native app for browsing characters from the Rick and Morty API. It provides search, status filters, pull-to-refresh, infinite scrolling, and character details in a focused production-style interface.

## Features

- Browse Rick and Morty characters with images and key profile details
- Search characters by name
- Filter by status: All, Alive, Dead, or Unknown
- Open a character detail modal with origin, location, gender, and episode count
- Pull to refresh the current result set
- Infinite scroll through paginated API results
- Loading, empty, error, and retry states
- Product app metadata and icon configured for iOS, Android, and web

## Tech Stack

- Expo SDK 56
- Expo Router
- React 19
- React Native 0.85
- TypeScript
- Rick and Morty API

## API

This app uses the public Rick and Morty API:

```text
https://rickandmortyapi.com/
```

No API key or environment variable is required.

## Getting Started

Install dependencies:

```bash
npm install
```

Start the Expo development server:

```bash
npm run start
```

Run on web:

```bash
npm run web
```

Run on Android:

```bash
npm run android
```

Run on iOS:

```bash
npm run ios
```

## Quality Checks

Run the TypeScript check:

```bash
npx tsc --noEmit
```

Run Expo lint if ESLint is configured in your environment:

```bash
npm run lint
```

## Project Structure

```text
src/
  app/
    _layout.tsx
    index.tsx
  components/
    CharacterCard.tsx
    CharacterModal.tsx
  services/
    rickAndMortyApi.ts
  types/
    character.ts
assets/
  images/
    app-icon.png
```

## App Metadata

The Expo app configuration is in `app.json`.

- App name: `Rick and Morty Explorer`
- Slug: `rick-and-morty-explorer`
- URL scheme: `rickandmortyexplorer`
- App icon and web favicon: `assets/images/app-icon.png`

## Notes

The app is intentionally focused on the character browsing workflow. The default Expo starter route and template UI have been removed so the deployed app presents only the product experience.
