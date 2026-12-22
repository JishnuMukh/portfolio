/**
 * Shared, mutable state the 3D scene reads every frame.
 * Sections write to it as they scroll into view; the scene eases toward it.
 *
 * stage:     0 = noise · 1 = grid · 2 = clusters · 3 = single signal
 * intensity: overall brightness of the field (lower behind dense content)
 */
export const sceneState = {
  stage: 0,
  intensity: 1,
};

type Listener = () => void;
const listeners = new Set<Listener>();

export function setScene(stage: number, intensity = 1) {
  if (sceneState.stage === stage && sceneState.intensity === intensity) return;
  sceneState.stage = stage;
  sceneState.intensity = intensity;
  listeners.forEach((l) => l());
}

/** Used by the scene to redraw a still frame when animation is off. */
export function onSceneChange(l: Listener) {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}
