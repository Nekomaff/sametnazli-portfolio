import { useEffect, useRef } from "react";
import { createAmbient } from "../lib/ambient";
import { addTick, pointer, prefersStill } from "../lib/motion";
import { sceneStore } from "../lib/scene";

/** A small tile of film grain, shared by the page and the cards. */
function makeGrain() {
  const size = 190;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const context = canvas.getContext("2d");
  if (!context) return;
  const image = context.createImageData(size, size);
  for (let i = 0; i < image.data.length; i += 4) {
    const light = Math.random() > 0.5 ? 255 : 0;
    image.data[i] = image.data[i + 1] = image.data[i + 2] = light;
    image.data[i + 3] = Math.random() * (light ? 20 : 34);
  }
  context.putImageData(image, 0, 0);
  document.documentElement.style.setProperty("--grain", `url(${canvas.toDataURL()})`);
}

/** The coloured field behind the whole page. */
export function Ambient() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    makeGrain();
    const canvas = canvasRef.current;
    const field = canvas && createAmbient(canvas);
    if (!canvas || !field) {
      canvas?.remove();
      return;
    }
    const still = prefersStill();
    let width = 0;
    let height = 0;
    const resize = () => {
      // phones resize the page when the address bar hides, ignore small steps
      if (window.innerWidth === width && Math.abs(window.innerHeight - height) < 130) return;
      width = window.innerWidth;
      height = window.innerHeight;
      field.resize(width, height);
    };
    resize();
    field.setScene(sceneStore.get(), true);
    const unsubscribe = sceneStore.subscribe(() => field.setScene(sceneStore.get(), still));
    window.addEventListener("resize", resize);
    const stop = addTick((time, delta) =>
      field.frame(
        still ? 20 : time,
        delta,
        still ? 0 : window.scrollY / window.innerHeight,
        still ? { x: 0, y: 0 } : pointer,
      ),
    );
    return () => {
      stop();
      unsubscribe();
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="ambient" aria-hidden="true">
      <canvas ref={canvasRef} />
      <div className="dots" />
      <div className="grain" />
    </div>
  );
}
