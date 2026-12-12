# Lokesh Chaudhary portfolio

React 18 with JSX and esbuild. Requires Node.js 18 or newer.

- Run `npm install` on a fresh checkout.
- Run `npm run dev` and open http://127.0.0.1:5173. Refresh after editing JSX or CSS. Restart for changes to HTML or images.
- Run `npm run build` to generate the static site. Publish the contents of `dist/` or open `dist/index.html` locally.

The introduction and portrait interaction live in `src/Hero.jsx`. The simulated device and dialogs live in `src/DeviceLab.jsx`. The main layout and shared state live in `src/main.jsx`. No API server is required.
Vercel publishes public/ after npm run build. The build also keeps dist/ for local previews.
