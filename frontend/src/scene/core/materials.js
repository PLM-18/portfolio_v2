import { mat } from './helpers';

// Materials reused across many objects in the room.
export function createMaterials() {
  return {
    dark: mat(0x151822, { roughness: 0.45, metalness: 0.25 }),
    matteBlack: mat(0x1b1f2a, { roughness: 0.55, metalness: 0.15 }),
    aluminium: mat(0xc4cbd6, { metalness: 0.82, roughness: 0.28 }),
    wood: mat(0x7a5233, { roughness: 0.55 }),
    black: mat(0x1b1d24),
  };
}
