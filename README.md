# Brackets Frontend

This is the Brackets Frontend.

## Index

- [Brackets Frontend](#brackets-frontend)
  - [Index](#index)
  - [ENVIRONMENTS](#environments)
  - [Working with the Project](#working-with-the-project)
    - [Installation](#installation)
    - [Running the Development Server](#running-the-development-server)
    - [Building for Production](#building-for-production)
    - [Unit Testing](#unit-testing)
    - [Linting the Project](#linting-the-project)
    - [Type Checking the Project](#type-checking-the-project)
  - [React + TypeScript + Vite](#react--typescript--vite)
  - [Packages and Dependencies](#packages-and-dependencies)
    - [Component Library and Styling](#component-library-and-styling)
    - [Routing](#routing)
    - [Querying Data](#querying-data)
    - [Forms \& Validation](#forms--validation)
    - [Internationalization](#internationalization)
    - [Date Times](#date-times)
    - [Testing](#testing)
    - [State Management](#state-management)
    - [Animations](#animations)
    - [Prettier](#prettier)
  - [VS Code Extensions](#vs-code-extensions)
  - [Theming](#theming)
  - [Linting](#linting)
  - [API](#api)
    - [API Response \& Request Types](#api-response--request-types)
    - [API Calls](#api-calls)
  - [Providers](#providers)



## ENVIRONMENTS

```bash
# API Configuration
VITE_API_BASE_URL=https://backend.azurewebsites.net

# Asset Storage
VITE_ASSETS_STORAGE_URL=https://clientgameenvironment.blob.core.windows.net/web-app-images
VITE_STORAGE_RESOURCE_NAME=clientgameenvironment


# Analytics
VITE_GTAG_ENABLED=false
VITE_GTM_TOKEN=GTM-XXXXXX

# App Configuration
VITE_CLIENT=client 
VITE_DEBUG_MODE=false
```

## Working with the Project

General information about the project and how to get started.

### Installation

Clone the repository and install the dependencies:

```bash
git clone https://github.com/bracket-frontend.git
cd bracket-frontend
npm install
```

### Running the Development Server

To get started, run the following commands:

```bash
npm install
npm run dev
```

This will start the development server and open the application in your browser.

NOTE: using `slug`
In dev environment, you can add searchParam in url `?slug=dev` to see the content.

### Building for Production

To build the application for production, run the following command:

```bash
npm run build
```

This will generate a production build of the application in the `dist` directory.

### Unit Testing

Unit testing is handled using [Vitest](https://vitest.dev/).

To run the unit tests, run the following command:

```bash
npm run test
```

### Linting the Project

Linting is handled using [ESLint](https://eslint.org/) and [Prettier](https://prettier.io/).

To run the linting, run the following command:

```bash
npm run lint
```

### Type Checking the Project

Type checking is handled using [TypeScript](https://www.typescriptlang.org/).

To run the type checking, run the following command:

```bash
npm run check-types
```

## React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Packages and Dependencies

The packages and dependencies used in this project are listed below, along with links to their documentation.

### Component Library and Styling

This project uses [Shadcn UI](https://ui.shadcn.com/) for the component library (Even though it's technically not a library that is installed) and [Tailwind](https://tailwindcss.com/) for styling.

**MOST OF THE COMPONENTS YOU NEED ARE AVAILABLE IN THE [Shadcn UI](https://ui.shadcn.com/) DOCUMENTATION**. To install the components, use the CLI. For example, to install the `Calendar` component, run the following command:

```bash
npx shadcn-ui@latest add calendar
```

Your component will be added in the `src/components/ui` directory.

To Customize the component, you can edit the `src/components/ui/calendar.tsx` file, or whichever component you want to customize.

Icons are handled using [Lucide](https://lucide.dev/).

### Routing

Routing is handled by [TanStack Router](https://tanstack.com/router/v1/docs/overview) and [TanStack React Router](https://tanstack.com/router/v1/docs/react/overview).

This template contains a simple setup and even has an example of how to use a layout file. For more information on layout files, please refer to the [TanStack Router Docs](https://tanstack.com/router/latest/docs/framework/react/guide/routing-concepts#pathless--layout-routes).

### Querying Data

Data is queried using [TanStack Query](https://tanstack.com/query/v4/docs/overview).

### Forms & Validation

Forms are handled using [React Hook Form](https://react-hook-form.com/).

Validation is handled using [Zod](https://zod.dev/).

Shadcn UI provides a set of [Form Components](https://ui.shadcn.com/docs/components/form) that you can use to build forms. Those docs go over how to integrate and use them with the chosen form library (React Hook Form in this case).

### Internationalization

Internationalization is handled using [i18next](https://www.i18next.com/).

In order to get TypeSafety, you need to update the `@types/resources.d.ts` file to include the translations to be used.

`translation.json` files are located in the `public/locales/{locale}` directory. For example the default language is English, so the `translation.json` file is located in `public/locales/en/translation.json`.

### Date Times

Dates and Times are handled using [DayJS](https://day.js.org/).

### Testing

Unit testing is handled using [Vitest](https://vitest.dev/).

### State Management

State Management is handled using [Zustand](https://github.com/pmndrs/zustand).

Stores are located in the `src/hooks/stores` directory.

### Animations

Animations are handled using [Framer Motion](https://www.framer.com/motion/).

To adjust the animation for the route transitions, you can update the properties in the `src/components/AnimatedOutlet.component.tsx` file.

### Prettier

Prettier is used to format the code. It is configured in the `.prettierrc` file.

## VS Code Extensions

The following VS Code extensions are recommended for the development environment:

- [ESLint](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint)
- [Prettier](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode)
- [Tailwind CSS IntelliSense](https://marketplace.visualstudio.com/items?itemName=bradlc.vscode-tailwindcss)
- [Tailwind CSS Snippets](https://marketplace.visualstudio.com/items?itemName=dsznajder.es7-react-js-snippets)
- [JSON to Typescript](https://marketplace.visualstudio.com/items?itemName=mariusalchimavicius.json-to-ts)
- [SonarLint](https://marketplace.visualstudio.com/items?itemName=SonarSource.sonarlint-vscode)

We've also implemented certain settings in the `.vscode/settings.json` file to improve the development experience:

```json
{
  // JavaScript
  //turn it on for JS and JSX
  "[javascript]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode",
    "editor.formatOnSave": true
  },
  "[javascriptreact]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode",
    "editor.formatOnSave": true
  }
}
```

## Theming

We use the theming capabilities of Tailwind to create a consistent look and feel across the application. The theming is defined in the `tailwind.config.js` file. **IMPORTANT** Only extend the theme in the `theme.extend` section. Do not override the entire theme.

Obviously feel free to change the colors and styles to your liking or needs.

For more documentation on theming, please refer to the [Tailwind documentation](https://tailwindcss.com/docs/theme).

## Linting

We use [ESLint](https://eslint.org/) to lint the code. The configuration is defined in the `.eslintrc.config.js` file.

It is strongly recommended to install the [ESLint extension](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint) for VS Code to get the best experience.

It is also strongly recommended to install the [SonarLint extension](https://marketplace.visualstudio.com/items?itemName=SonarSource.sonarlint-vscode) for VS Code to get the best experience and catch linting issues before they are committed.

Linting will be checked in CI for all PRs.

## API

How to use Tanstack Query, Axios, and write Request and Response types.

### API Response & Request Types

Ideally, we want to generate the API types from the backend. However, this is not always possible. In this case, you can manually write the types in the `src/@types/api.types.ts` file.

If manually writing the types, then feel free to abstract the types into a separate file and import it in the `api.types.ts` file.

### API Calls

Store api calls and queries in the `src/api` directory. There are examples of how to write api calls in the `src/api/comments/` directory.

## Providers

All providers are to be added in the `src/routes/__root.tsx` file.
