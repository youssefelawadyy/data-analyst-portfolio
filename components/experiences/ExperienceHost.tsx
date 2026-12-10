"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import type { RendererSlot } from "./renderer";

export function ExperienceHost({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = root.current;
    const hero = container?.querySelector<HTMLElement>('[data-experience="hero"]');
    const approach = container?.querySelector<HTMLElement>('[data-experience="approach"]');
    const story = container?.querySelector<HTMLElement>("[data-approach-story]");
    const connections = container?.querySelector<HTMLElement>('[data-experience="connections"]');
    const purpose = container?.querySelector<HTMLElement>('[data-experience="purpose"]');
    if (!hero || !approach || !story || !connections || !purpose) return;

    const steps = [...story.querySelectorAll<HTMLElement>("[data-approach-stage]")];
    const phases = [...story.querySelectorAll<HTMLElement>("[data-phase]")];
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let progress = 0;
    let stage = -1;
    let scheduled = 0;
    let stopped = false;
    let loading = false;
    let attempted = false;
    let renderer: { sync: () => void; dispose: () => void } | undefined;

    function updateStory() {
      scheduled = 0;
      if (document.hidden) return;
      const readingLine = innerHeight * (innerWidth <= 730 ? .70 : .55);
      const centers = steps.map((step) => {
        const box = step.getBoundingClientRect();
        return box.top + box.height * .28;
      });
      const next = centers.findIndex((line) => line > readingLine);
      progress = next === -1 ? steps.length - 1 : next === 0 ? 0 :
        next - 1 + (readingLine - centers[next - 1]) / (centers[next] - centers[next - 1]);
      const current = Math.round(progress);
      if (current !== stage) {
        stage = current;
        steps.forEach((step, index) => {
          step.dataset.current = String(index === stage);
        });
        phases.forEach((phase, index) => {
          if (index === stage) phase.setAttribute("aria-current", "step");
          else phase.removeAttribute("aria-current");
          phase.dataset.current = String(index === stage);
        });
      }
      renderer?.sync();
    }

    function schedule() {
      if (!scheduled && !document.hidden) scheduled = requestAnimationFrame(updateStory);
    }

    function updateMotion() {
      story!.dataset.live = String(!motion.matches && renderer !== undefined);
      if (motion.matches) {
        renderer?.dispose();
        renderer = undefined;
        attempted = false;
      }
      schedule();
      start();
    }

    const visible = new Set<Element>();
    function transitionSlot(element: HTMLElement, variant: "connections" | "purpose"): RendererSlot {
      return {
        element,
        foreground() {
          const rect = element.getBoundingClientRect();
          return rect.top + rect.height / 2 < innerHeight * .66;
        },
        progress() {
          const rect = element.getBoundingClientRect();
          const center = rect.top + rect.height / 2;
          return Math.min(1, Math.max(0, (innerHeight * .86 - center) / (innerHeight * .58)));
        },
        async load() {
          const { createTransitionScene } = await import("./transitionScene");
          return (compact) => createTransitionScene(variant, compact);
        },
      };
    }
    function start() {
      if (stopped || loading || attempted || !visible.size || document.hidden || motion.matches) return;
      loading = true;
      void import("./renderer").then(({ mountRenderer }) => {
        if (stopped || !visible.size || document.hidden || motion.matches) return;
        attempted = true;
        const slots: RendererSlot[] = [
          { element: approach!, progress: () => progress, load: async () => (await import("./approachScene")).createApproachScene },
          transitionSlot(connections!, "connections"),
          transitionSlot(purpose!, "purpose"),
          { element: hero!, load: async () => (await import("./heroScene")).createHeroScene },
        ];
        renderer = mountRenderer(slots);
        story!.dataset.live = String(renderer !== undefined);
        schedule();
      }).catch(() => { attempted = true; }).finally(() => { loading = false; });
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) visible.add(target);
        else visible.delete(target);
      });
      start();
    });
    observer.observe(hero);
    observer.observe(approach);
    observer.observe(connections);
    observer.observe(purpose);
    function onVisibility() {
      renderer?.sync();
      schedule();
      start();
    }

    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    document.addEventListener("visibilitychange", onVisibility);
    motion.addEventListener("change", updateMotion);
    updateMotion();

    return () => {
      stopped = true;
      cancelAnimationFrame(scheduled);
      observer.disconnect();
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
      document.removeEventListener("visibilitychange", onVisibility);
      motion.removeEventListener("change", updateMotion);
      renderer?.dispose();
    };
  }, []);

  return <div ref={root}>{children}</div>;
}
