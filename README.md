# Studio Sunday React Application

This React application is used for testing deployment and navigation with GitHub Pages.

## GitHub Pages URL

The published application is available at:

**https://kishansainidev08.github.io/reactapp/**

## GitHub Pages Changes

- Changed routing to `HashRouter` so navigation works on GitHub Pages.
- Set `homepage` to `"."` in `package.json` for relative asset paths.
- Changed the build output from `build` to `docs` using `BUILD_PATH=docs react-scripts build`.
- Committed the `docs` folder and configured GitHub Pages to deploy it from the `main` branch.

## Navigation

The application uses hash-based React Router navigation. Available pages:

- Home: https://kishansainidev08.github.io/reactapp/#/
- Work: https://kishansainidev08.github.io/reactapp/#/work
- Services: https://kishansainidev08.github.io/reactapp/#/services
- About: https://kishansainidev08.github.io/reactapp/#/about

## Local Development

Install dependencies and start the development server:

```bash
npm install
npm start
```

Open http://localhost:3000 to view the app locally.

## Available Scripts

- `npm start` - Runs the app in development mode.
- `npm test` - Runs the test suite in interactive watch mode.
- `npm run build` - Builds the app for production into the `docs` directory for GitHub Pages.

## Deployment

The production build is configured to use the `docs` directory. After making changes, run:

```bash
npm run build
```

Commit and push the updated `docs` directory to the `main` branch. In the GitHub Pages repository settings, configure the deployment source to use the `docs` folder on `main`.
