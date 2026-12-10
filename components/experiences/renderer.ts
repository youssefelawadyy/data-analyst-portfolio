import { Camera, Color, Scene, WebGLRenderer } from "three";

type ScenePalette = {
  ink: Color;
  teal: Color;
  heroGold: Color;
  transitionGold: Color;
  line: Color;
};

function readPalette(): ScenePalette {
  const style = getComputedStyle(document.documentElement);
  const color = (token: string) => new Color(style.getPropertyValue(token).trim());
  const line = color("--color-accent");
  return {
    ink: color("--color-text").convertLinearToSRGB(),
    teal: line.clone().convertLinearToSRGB(),
    heroGold: color("--scene-hero-gold").convertLinearToSRGB(),
    transitionGold: color("--scene-transition-gold").convertLinearToSRGB(),
    line,
  };
}

export type Experience = {
  setPalette: (palette: ScenePalette) => void;
  scene: Scene;
  camera: Camera;
  update: (seconds: number, pointerX: number, pointerY: number, ratio: number, progress: number, delta: number, aspect: number) => boolean | void;
  dispose: () => void;
};

type CreateScene = (compact: boolean) => Experience;

export type RendererSlot = {
  element: HTMLElement;
  load: () => Promise<CreateScene>;
  progress?: () => number;
  foreground?: () => boolean;
};

export function mountRenderer(slots: RendererSlot[]) {
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  const surface = canvas.getContext("webgl2", { alpha: true, antialias: false, powerPreference: "low-power" });
  if (!surface) return;

  const finePointer = matchMedia("(hover: hover) and (pointer: fine)");
  const compact = matchMedia("(max-width: 700px)");
  const scenes = new Map<RendererSlot, Experience>();
  const factories = new Map<RendererSlot, CreateScene>();
  const loading = new Set<RendererSlot>();
  const visible = new Set<Element>();
  let renderer: WebGLRenderer | undefined;
  let active: RendererSlot | undefined;
  let stopped = false;
  let frame = 0, lastFrame = 0, seconds = 0;
  let pointerX = -100, pointerY = -100;
  let dimensions = "";
  let palette = readPalette();

  function cancel() {
    cancelAnimationFrame(frame);
    frame = 0;
    lastFrame = 0;
  }

  function show(slot?: RendererSlot) {
    if (active === slot) return;
    if (active) active.element.dataset.scene = "static";
    active = slot;
    canvas.style.visibility = slot ? "visible" : "hidden";
    if (slot) slot.element.append(canvas);
  }

  function disposeScenes() {
    scenes.forEach((scene) => scene.dispose());
    scenes.clear();
    dimensions = "";
  }

  function release() {
    cancel();
    show();
    disposeScenes();
    renderer?.dispose();
    renderer = undefined;
  }

  function setup() {
    if (stopped || !surface) return;
    try {
      renderer = new WebGLRenderer({ canvas, context: surface });
      renderer.autoClear = false;
      renderer.setClearColor(0, 0);
      sync();
    } catch {
      release();
    }
  }

  function getScene(slot: RendererSlot) {
    const existing = scenes.get(slot);
    if (existing) return existing;
    const create = factories.get(slot);
    if (create) {
      const scene = create(compact.matches);
      scene.setPalette(palette);
      scenes.set(slot, scene);
      return scene;
    }
    if (!loading.has(slot)) {
      loading.add(slot);
      void slot.load().then((factory) => {
        if (stopped) return;
        factories.set(slot, factory);
        sync();
      }).catch(() => { /* Keep static fallback if a scene chunk cannot load. */ });
    }
  }

  function tick(now: number) {
    frame = 0;
    if (!renderer || document.hidden) return;
    const inView = slots.filter(({ element }) => {
      if (!visible.has(element)) return false;
      const rect = element.getBoundingClientRect();
      return rect.bottom > 0 && rect.top < innerHeight && rect.width > 0 && rect.height > 0;
    });
    const slot = inView.find((candidate) => candidate.foreground?.()) ?? inView[0];
    if (!slot) {
      show();
      lastFrame = 0;
      return;
    }
    const scene = getScene(slot);
    if (!scene) {
      show();
      return;
    }
    if (lastFrame && now - lastFrame < 28) {
      frame = requestAnimationFrame(tick);
      return;
    }

    const delta = lastFrame ? Math.min((now - lastFrame) / 1000, .1) : 1 / 30;
    seconds += delta;
    lastFrame = now;
    show(slot);
    const box = slot.element.getBoundingClientRect();
    const ratio = Math.min(devicePixelRatio, compact.matches ? 1 : 1.75);
    const size = `${box.width}:${box.height}:${ratio}`;
    if (size !== dimensions) {
      renderer.setPixelRatio(ratio);
      renderer.setSize(box.width, box.height, false);
      dimensions = size;
    }
    const moving = scene.update(seconds, (pointerX - box.left) / box.width * 2 - 1,
      1 - (pointerY - box.top) / box.height * 2, ratio, slot.progress?.() ?? 0, delta, box.width / box.height);
    const left = Math.max(0, box.left);
    const right = Math.min(innerWidth, box.right);
    const top = Math.max(0, box.top);
    const bottom = Math.min(innerHeight, box.bottom);
    renderer.setViewport(0, 0, box.width, box.height);
    renderer.setScissorTest(false);
    renderer.clear();
    renderer.setScissor(left - box.left, box.bottom - bottom, Math.max(0, right - left), Math.max(0, bottom - top));
    renderer.setScissorTest(true);
    renderer.render(scene.scene, scene.camera);
    slot.element.dataset.scene = "active";
    if (moving !== false) frame = requestAnimationFrame(tick);
    else lastFrame = 0;
  }

  function sync() {
    if (!renderer || !visible.size || document.hidden) {
      cancel();
      if (!visible.size) show();
    } else if (!frame) {
      frame = requestAnimationFrame(tick);
    }
  }

  function onPointer(event: PointerEvent) {
    if (!finePointer.matches || event.pointerType !== "mouse") return;
    pointerX = event.clientX;
    pointerY = event.clientY;
  }

  function clearPointer() {
    pointerX = pointerY = -100;
  }

  function onLost(event: Event) {
    event.preventDefault();
    release();
  }

  function onCompactChange() {
    disposeScenes();
    sync();
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) visible.add(target);
      else visible.delete(target);
    });
    sync();
  });
  const themeObserver = new MutationObserver(() => {
    palette = readPalette();
    scenes.forEach((scene) => scene.setPalette(palette));
    sync();
  });
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  const resize = new ResizeObserver(sync);
  slots.forEach(({ element }) => { observer.observe(element); resize.observe(element); });
  document.addEventListener("visibilitychange", sync);
  document.documentElement.addEventListener("pointerleave", clearPointer);
  addEventListener("pointermove", onPointer, { passive: true });
  compact.addEventListener("change", onCompactChange);
  canvas.addEventListener("webglcontextlost", onLost);
  canvas.addEventListener("webglcontextrestored", setup);
  setup();

  return {
    sync,
    dispose() {
      stopped = true;
      observer.disconnect();
      resize.disconnect();
      themeObserver.disconnect();
      document.removeEventListener("visibilitychange", sync);
      document.documentElement.removeEventListener("pointerleave", clearPointer);
      removeEventListener("pointermove", onPointer);
      compact.removeEventListener("change", onCompactChange);
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", setup);
      release();
      surface.getExtension("WEBGL_lose_context")?.loseContext();
      canvas.remove();
    },
  };
}
