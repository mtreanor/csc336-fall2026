# 12-1-26: React + Express Click Counter

A React page with a button. Each click adds one to two numbers:

- **You clicked:** kept in React state, so only this browser tab knows about it.
- **Everyone has clicked:** kept in a variable on the server, so every visitor shares it.
  Open two tabs and click in both to see the difference.

## Files to read

| File | What it does |
| --- | --- |
| `client/src/App.jsx` | The React component: state, the click handler, the `fetch`, and the JSX. |
| `client/src/main.jsx` | Starts React and puts `App` on the page. |
| `server/server.js` | The Express server: serves `public/` and answers `/count`. |
| `client/vite.config.js` | Tells Vite to build into `server/public`. |

Everything else is the standard Vite setup from the
[Getting Started with React](../../assignments/react-setup.html) guide. You don't need to read it.

**Don't edit `server/public/`.** Vite writes those files every time it builds, so your changes
would be erased. Edit `client/src/` instead.

## Run it

Install packages in both folders (only needed once):

```bash
cd server
npm install
cd ../client
npm install
```

Then use two terminals:

| Terminal | Folder | Command |
| --- | --- | --- |
| 1 | `server/` | `node --watch server.js` |
| 2 | `client/` | `npm run watch` |

Open http://localhost:3000.

Just want to see it run? `server/public/` already has a built copy, so terminal 1 by itself is enough.
