import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { OutlinePass } from 'three/examples/jsm/postprocessing/OutlinePass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

const HIGHLIGHT = new THREE.Color(0x27e1ff);

/**
 * Render pipeline: MSAA scene render -> hover outline -> bloom -> tone mapping.
 * Bloom only picks up colours brighter than 1.5 (see `glow()` in helpers.js), so
 * screen text stays crisp while LEDs, bulbs and fans glow.
 */
export function createPostProcessing(renderer, scene, camera) {
  const size = renderer.getSize(new THREE.Vector2());
  const target = new THREE.WebGLRenderTarget(size.x, size.y, { type: THREE.HalfFloatType, samples: 4 });
  const composer = new EffectComposer(renderer, target);

  composer.addPass(new RenderPass(scene, camera));

  const outline = new OutlinePass(size.clone(), scene, camera);
  Object.assign(outline, { edgeStrength: 4, edgeGlow: 0.6, edgeThickness: 1.5, pulsePeriod: 0 });
  outline.visibleEdgeColor.copy(HIGHLIGHT);
  outline.hiddenEdgeColor.set(0x0a3a48);
  composer.addPass(outline);

  const bloom = new UnrealBloomPass(size.clone().multiplyScalar(0.5), 0.3, 0.35, 1.5);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
  composer.setSize(size.x, size.y); // applies the renderer's pixel ratio to every pass

  let hovered = null;
  let showcase = [];
  let showcaseUntil = 0;

  function select(now) {
    if (hovered) {
      outline.selectedObjects = [hovered];
      outline.pulsePeriod = 0;
    } else if (now < showcaseUntil) {
      outline.selectedObjects = showcase;
      outline.pulsePeriod = 1.6;
    } else {
      outline.selectedObjects = [];
    }
  }

  return {
    render(now) {
      select(now);
      composer.render();
    },
    setSize(w, h) {
      composer.setSize(w, h);
    },
    /** Outline the object under the pointer (or nothing). */
    hover(object) {
      hovered = object;
    },
    /** Briefly pulse an outline around `objects` so visitors see what is clickable. */
    showcase(objects, now, seconds = 4) {
      showcase = objects;
      showcaseUntil = now + seconds;
    },
    dispose() {
      composer.dispose();
      target.dispose();
    },
  };
}
