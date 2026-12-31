import { canvasTexture } from '../core/helpers';
import { DOC_FILES } from '../../data/docs';
import { unlock } from '../../achievements/achievementStore';
import { music } from '../../audio/lofiMusic';
import { DOCK_Y, SCREEN_H, SCREEN_W, dockAppAt, drawDock } from './appDock';
import { docIndexAt, drawDocsScreen } from './docsScreen';
import { createHobbiesApp } from './hobbiesApp';
import { createScratchpad } from './scratchpad';
import { LAPTOP_H, LAPTOP_W, drawLaptopScreen } from './laptopScreen';

const FIG_FRAME_TIME = 0.033; // the hobbies canvas animates at ~30 fps

// Owns the canvases drawn onto the two monitors and the laptop.
export function createScreens() {
  const left = canvasTexture(SCREEN_W, SCREEN_H);
  const right = canvasTexture(SCREEN_W, SCREEN_H);
  const laptop = canvasTexture(LAPTOP_W, LAPTOP_H);

  const hobbies = createHobbiesApp();
  const scratchpad = createScratchpad();
  let appMode = 'docs'; // left monitor: 'docs' | 'fig'
  let activeDoc = 0;
  let lastFigFrame = 0;
  let time = 0;

  function drawStatic() {
    if (appMode !== 'fig') {
      drawDocsScreen(left.ctx, activeDoc);
      drawDock(left.ctx, appMode);
    }
    scratchpad.draw(right.ctx, time, music);
    drawLaptopScreen(laptop.ctx, music);
    left.texture.needsUpdate = right.texture.needsUpdate = laptop.texture.needsUpdate = true;
  }

  function setApp(mode) {
    appMode = mode;
    if (mode === 'fig') {
      lastFigFrame = 0;
      unlock('figma');
    }
    drawStatic();
  }

  return {
    textures: { left: left.texture, right: right.texture, laptop: laptop.texture },
    get hobbiesOpen() {
      return appMode === 'fig';
    },
    hobbies,

    /** Redraws the docs, scratchpad and laptop. Called ~10x per second and after input. */
    redraw: drawStatic,

    /** Per-frame: keeps the blink clock current and animates the hobbies canvas. */
    tick(t) {
      time = t;
      if (appMode === 'fig' && t - lastFigFrame > FIG_FRAME_TIME) {
        lastFigFrame = t;
        hobbies.draw(left.ctx, performance.now() / 1000);
        left.texture.needsUpdate = true;
      }
    },

    /** Click on the left monitor at canvas pixel (px, py). */
    clickLeftMonitor(px, py) {
      if (py >= DOCK_Y) {
        const app = dockAppAt(px);
        if (app) setApp(app);
        return;
      }
      if (appMode === 'fig') return;
      const i = docIndexAt(px, py);
      if (i === null) activeDoc = (activeDoc + 1) % DOC_FILES.length;
      else if (i >= 0) activeDoc = i;
      drawStatic();
    },

    handleKey(e) {
      const preventDefault = scratchpad.handleKey(e);
      drawStatic();
      return preventDefault;
    },
  };
}
