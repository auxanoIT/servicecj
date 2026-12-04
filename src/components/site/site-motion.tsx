"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const cardNames = new Set(["card", "article", "articleCard", "topicCard", "scenario", "problem", "step", "priority", "serviceDetail", "condition", "destination"]);
const buttonNames = new Set(["button", "primary", "secondary", "outlineButton", "whiteButton", "quote", "continue", "cta"]);
const movingNames = new Set(["rail", "track", "marquee", "carousel", "showcase"]);
const excluded = "form, fieldset, dialog, [hidden], [aria-hidden='true'], [aria-live], [data-motion='none']";

function named(element: Element, names: Set<string>) {
  return [...element.classList].some(token => token.split(/[_\s]+/).some(part => names.has(part)));
}

function inMovingRegion(element: Element, root: Element) {
  for (let parent = element.parentElement; parent && parent !== root; parent = parent.parentElement) {
    if (named(parent, movingNames) || parent.getAttribute("aria-roledescription") === "carousel") return true;
  }
  return false;
}

/** Progressive enhancement: content remains visible without JavaScript or observers. */
export function SiteMotion() {
  const pathname = usePathname();
  useEffect(() => {
    if (pathname?.startsWith("/admin") || pathname?.startsWith("/studio")) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const animations = new Map<HTMLElement, Animation>();
    const seen = new WeakSet<HTMLElement>();
    const observed = new Set<HTMLElement>();
    const marked = new Set<HTMLElement>();
    let frame = 0;
    let observer: IntersectionObserver | undefined;
    let mutation: MutationObserver | undefined;

    function reveal(element: HTMLElement, delay = 0) {
      if (seen.has(element)) return;
      seen.add(element);
      if (preference.matches || typeof element.animate !== "function" || document.visibilityState === "hidden") return;
      const animation = element.animate([
        { opacity: .35, transform: "translate3d(0, 14px, 0)" },
        { opacity: 1, transform: "translate3d(0, 0, 0)" },
      ], { duration: 560, delay, easing: "cubic-bezier(.22, 1, .36, 1)", fill: "backwards" });
      animations.set(element, animation);
      animation.onfinish = () => { animation.cancel(); animations.delete(element); };
    }

    function scan() {
      const root = document.querySelector("main");
      if (!root) return;
      const cards = [...root.querySelectorAll<HTMLElement>("a[class], article, div[class], [data-motion='card']")]
        .filter(element => (named(element, cardNames) || element.dataset.motion === "card") && !element.closest(excluded) && !inMovingRegion(element, root));
      const targets = new Set<HTMLElement>(cards);
      for (const card of cards) {
        card.dataset.scMotionCard = "";
        marked.add(card);
      }
      root.querySelectorAll<HTMLElement>("h1, h2, [data-motion='reveal']").forEach(heading => {
        if (heading.closest(excluded) || inMovingRegion(heading, root) || cards.some(card => card.contains(heading))) return;
        const parent = heading.parentElement;
        targets.add(parent && [...parent.children].every(child => /^(H1|H2|P)$/.test(child.tagName)) ? parent : heading);
      });
      root.querySelectorAll<HTMLElement>("a[class], button[class]").forEach(button => {
        if (!named(button, buttonNames) || inMovingRegion(button, root)) return;
        button.dataset.scMotionButton = "";
        marked.add(button);
      });
      for (const target of targets) {
        if (observed.has(target)) continue;
        observed.add(target);
        observer?.observe(target);
      }
    }

    function schedule() {
      if (frame) return;
      frame = requestAnimationFrame(() => { frame = 0; scan(); });
    }

    function stopMotion() {
      if (!preference.matches) return;
      animations.forEach(animation => animation.cancel());
      animations.clear();
    }

    function finishForInteraction(event: Event) {
      if (!(event.target instanceof Element)) return;
      animations.forEach((animation, element) => {
        if (element.contains(event.target as Node)) { animation.cancel(); animations.delete(element); }
      });
    }

    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const element = entry.target as HTMLElement;
          const index = element.dataset.scMotionCard !== undefined && element.parentElement
            ? [...element.parentElement.children].filter(child => child instanceof HTMLElement && child.dataset.scMotionCard !== undefined).indexOf(element) : 0;
          reveal(element, Math.max(0, index % 4) * 45);
          observer?.unobserve(element);
        }
      }, { threshold: .08, rootMargin: "0px 0px -24px 0px" });
    }
    mutation = new MutationObserver(schedule);
    const main = document.querySelector("main");
    if (main) mutation.observe(main, { childList: true, subtree: true });
    preference.addEventListener("change", stopMotion);
    document.addEventListener("focusin", finishForInteraction);
    document.addEventListener("pointerover", finishForInteraction);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      mutation?.disconnect();
      preference.removeEventListener("change", stopMotion);
      document.removeEventListener("focusin", finishForInteraction);
      document.removeEventListener("pointerover", finishForInteraction);
      animations.forEach(animation => animation.cancel());
      marked.forEach(element => { delete element.dataset.scMotionCard; delete element.dataset.scMotionButton; });
    };
  }, [pathname]);
  return null;
}
