# SuperSimpleDev Tutorial Projects

A workspace of frontend and full-stack practice projects built while following the SuperSimpleDev JavaScript, React, TypeScript, and ecommerce tutorials. The repo is organized as a learning lab: each folder focuses on a specific concept, from static HTML/CSS layouts to React state, API-backed ecommerce flows, routing, testing, and backend endpoints.

## Project Highlights

| Project | Path | What it covers |
| --- | --- | --- |
| YouTube clone | `youtube/` | Responsive HTML/CSS layout, header/sidebar composition, video grid styling, and asset-based UI recreation. |
| Amazon clone | `amazon/` | Vanilla JavaScript ecommerce flow with product data, cart state, checkout, orders, tracking, and Jasmine tests. |
| React chatbot | `chatbot/` | React components, state updates, message rendering, and Vite project structure. |
| Ecommerce frontend | `ecommerce/ecommerce-project/` | React ecommerce app with routes for home, checkout, and orders, API calls with Axios, cart updates, and Vitest setup. |
| Ecommerce backend | `ecommerce/ecommerce-backend/` | Express API for products, cart items, delivery options, orders, reset routes, and local JSON-backed data. |
| TypeScript practice | `ecommerce/type-script/` | React + TypeScript + Vite setup for typed component practice. |
| React basics | `ecommerce/react-basics/` | Small standalone HTML exercises for early React concepts. |

## Tech Stack

- HTML, CSS, and modern JavaScript
- React 19 with Vite
- TypeScript
- Express and Node.js
- Axios for frontend API requests
- Jasmine, Vitest, and Testing Library

## Repository Structure

```text
.
├── amazon/                    # Vanilla JS ecommerce clone
├── youtube/                   # HTML/CSS YouTube layout clone
├── chatbot/                   # React chatbot app
└── ecommerce/
    ├── ecommerce-project/     # React ecommerce frontend
    ├── ecommerce-backend/     # Express ecommerce API
    ├── type-script/           # React TypeScript practice
    └── react-basics/          # Intro React exercises
```

## Running the Projects

### Static HTML/CSS projects

Open these files directly in a browser:

- `youtube/youtube.html`
- `amazon/amazon.html`
- `amazon/checkout.html`
- `amazon/orders.html`
- `amazon/tracking.html`
- `ecommerce/react-basics/chatbot-basic/react-basics.html`
- `ecommerce/react-basics/chatbot-basic/chatbot.html`

### React chatbot

```bash
cd chatbot
npm install
npm run dev
```

### Ecommerce backend

```bash
cd ecommerce/ecommerce-backend
npm install
npm start
```

Use `npm run dev` in this folder if you have `nodemon` available and want auto-reload.

### Ecommerce frontend

Run the backend first, then start the frontend:

```bash
cd ecommerce/ecommerce-project
npm install
npm run dev
```

### TypeScript practice app

```bash
cd ecommerce/type-script
npm install
npm run dev
```

## Testing

Amazon vanilla JS tests can be opened in the browser:

```text
amazon/test-jasmine/tests.html
```

React ecommerce tests can be run from the ecommerce frontend folder:

```bash
cd ecommerce/ecommerce-project
npx vitest
```

If a project does not define a test script, use its `package.json` scripts as the source of truth.

## Notes

- This repo contains multiple independent tutorial projects, so dependencies are installed per project folder instead of from the repository root.
- Some folders are preserved as practice snapshots or experiments. The main maintained ecommerce pair is `ecommerce/ecommerce-project/` with `ecommerce/ecommerce-backend/`.
- Most image and icon assets are local to each tutorial project so the layouts can run without a hosted asset pipeline.
