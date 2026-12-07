// Frees GPU resources for everything under `root`.
export function disposeObject(root) {
  const textures = new Set();
  root.traverse((obj) => {
    obj.geometry?.dispose();
    const materials = Array.isArray(obj.material) ? obj.material : obj.material ? [obj.material] : [];
    materials.forEach((m) => {
      Object.values(m).forEach((v) => v?.isTexture && textures.add(v));
      m.dispose();
    });
  });
  textures.forEach((t) => t.dispose());
}
