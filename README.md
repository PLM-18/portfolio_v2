# Philemon Muleya · 3D Dev Room Portfolio

An interactive 3D developer room built with React, Three.js, and Vite. The whole room is procedural: every object, screen, and texture is generated in code, and the music and rain are synthesised with the Web Audio API. The site runs as a static frontend with no backend.

## Explore the room

1. Select **Take a seat** to sit at the desk. Drag to look around and scroll to lean in.
2. Click objects in the room. The window, curtains, both lamps, the chair, the speakers, the globe, the clock, and the sticky notes all respond.
3. On the left monitor, open files in the portfolio explorer, or switch to **Hobbies.fig** in the dock to drag and flip the hobby cards.
4. Type on your keyboard to fill the scratchpad on the right monitor. Use the laptop's controls to play music.
5. The dock at the bottom toggles day and night, the window, curtains, lamps, and rain, and opens the trophy list. Achievement progress is saved in the browser.

## Run locally

Use Node.js 20.19 or later within the 20.x line, or Node.js 22.12 or later.

```bash
cd frontend
npm ci
npm run dev
```

Open the local URL printed by Vite. From `frontend/` you can also run `npm run lint`, `npm run build`, and `npm run preview`. The build writes static files to `frontend/dist/`.

## Project structure

| Path (under `frontend/src/`) | Contents |
| --- | --- |
| `data/` | Editable content: portfolio documents, hobbies, achievements, music tracks, keyboard layout, globe map |
| `components/` | React HUD: intro, control dock, hint, hover prompt, globe badge, achievement toast and panel |
| `state/` | `roomStore.js` (shared room state) and `actions.js` (state changes, achievement rules, audio side effects) |
| `achievements/` | Achievement unlock store and badge icon drawing |
| `audio/` | Generated lo-fi music, rain noise, and the unlock chime |
| `scene/createDevRoom.js` | Builds the Three.js scene and runs the animation loop |
| `scene/core/` | Helpers, shared materials, lighting, camera rig, input handling |
| `scene/objects/` | One module per room object (desk, monitors, globe, curtains, rain, and so on) |
| `scene/screens/` | Canvas apps drawn onto the monitors and laptop |
| `assets/hobbies/` | Images used on the hobby cards |

To change the portfolio text, edit [`frontend/src/data/docs.js`](frontend/src/data/docs.js).

## Deployment

The [GitHub Pages workflow](.github/workflows/deploy.yml) builds the frontend on pushes to `main` and publishes `frontend/dist/` to the `gh-pages` branch. The custom domain is set in [`frontend/public/CNAME`](frontend/public/CNAME). A [separate workflow](.github/workflows/lint.yml) runs ESLint on pushes to `main` and pull requests targeting it.
