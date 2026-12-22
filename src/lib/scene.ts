import { useEffect, useRef, useSyncExternalStore } from "react";
import { pieces, type Scene } from "../data/site";

/*
 * The page has one colour scene at a time. Sections register themselves as
 * zones, and whichever zone sits in the middle of the screen sets the colours.
 */
let current: Scene = pieces.demon.scene;
let activeZone: Element | null = null;
let observer: IntersectionObserver | null = null;
const zones = new Map<Element, Scene>();
const listeners = new Set<() => void>();

function apply(scene: Scene) {
  if (scene === current) return;
  current = scene;
  const style = document.documentElement.style;
  style.setProperty("--scene-tint", scene.tint);
  style.setProperty("--scene-deep", scene.deep);
  style.setProperty("--scene-base", scene.base);
  style.setProperty("--scene-a", scene.glowA);
  style.setProperty("--scene-b", scene.glowB);
  listeners.forEach((listener) => listener());
}

function getObserver() {
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) if (entry.isIntersecting) activeZone = entry.target;
      const scene = activeZone && zones.get(activeZone);
      if (scene) apply(scene);
    },
    { rootMargin: "-49% 0px -49% 0px" },
  );
  return observer;
}

export const sceneStore = {
  get: () => current,
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
};

export const useScene = () => useSyncExternalStore(sceneStore.subscribe, sceneStore.get);

export function useSceneZone<T extends Element>(scene: Scene) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    zones.set(element, scene);
    getObserver().observe(element);
    if (activeZone === element) apply(scene);
  }, [scene]);

  useEffect(() => {
    const element = ref.current;
    return () => {
      if (!element) return;
      observer?.unobserve(element);
      zones.delete(element);
    };
  }, []);

  return ref;
}
