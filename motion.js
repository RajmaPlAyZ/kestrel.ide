import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { animate, stagger } from "animejs";
import { PerspectiveCamera, Vector3 } from "three";
import { createEffect, on } from "solid-js";
gsap.registerPlugin(ScrollTrigger);
const reduced = matchMedia("(prefers-reduced-motion: reduce)");

export function revealOnChange(signal, selector) {
  createEffect(
    on(
      signal,
      () => {
        if (reduced.matches) return;
        const rows = document.querySelectorAll(selector);
        gsap.killTweensOf(rows);
        gsap.fromTo(
          rows,
          { opacity: 0.18, y: 9 },
          {
            opacity: 1,
            y: 0,
            duration: 0.32,
            stagger: 0.055,
            ease: "power3.out",
            clearProps: "opacity,transform",
          },
        );
      },
      { defer: true },
    ),
  );
}
export function motion() {
  if (reduced.matches) return;
  const scroll = new Lenis({ autoRaf: true, anchors: true, lerp: 0.13 });
  scroll.on("scroll", ScrollTrigger.update);
  animate(".intro > *", {
    translateY: [15, 0],
    opacity: [0, 1],
    delay: stagger(75),
    duration: 630,
    ease: "outExpo",
  });
  gsap.set(".bot", { xPercent: -50 });
  gsap.to(".bot", {
    xPercent: -50,
    yPercent: 9,
    rotation: 4,
    scrollTrigger: {
      trigger: ".stage",
      start: "top 48%",
      end: "bottom top",
      scrub: 1,
    },
  });
  gsap.from(".float", {
    opacity: 0,
    y: 24,
    stagger: 0.14,
    delay: 0.3,
    duration: 0.68,
    ease: "power3.out",
    clearProps: "opacity,transform",
  });
  for (const selector of [
    ".agents span",
    ".panels > div",
    ".keys button",
    ".film details",
  ]) {
    gsap.from(selector, {
      y: 18,
      opacity: 0.15,
      stagger: 0.08,
      duration: 0.55,
      ease: "power3.out",
      clearProps: "opacity,transform",
      scrollTrigger: { trigger: selector, start: "top 96%", once: true },
    });
  }
  for (const el of document.querySelectorAll(".tour,.lab,.keys,.end")) {
    gsap.from(el, {
      y: 36,
      duration: 0.85,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 94%", once: true },
    });
  }
  const canvas = document.querySelector(".sky"),
    ctx = canvas.getContext("2d");
  const camera = new PerspectiveCamera(46, 1, 0.1, 100);
  camera.position.z = 6;
  camera.updateMatrixWorld();
  const point = new Vector3();
  let x = 0,
    y = 0,
    w,
    h;
  function paint() {
    ctx.clearRect(0, 0, w, h);
    for (let j = 0; j < 32; j++) {
      ctx.beginPath();
      for (let i = 0; i <= 150; i++) {
        const u = (i / 150) * 2 - 1,
          t = u * 4.6 + j * 0.042 + x * 0.32;
        point
          .set(
            u * camera.aspect * 3.8,
            Math.sin(t) * 0.76 - 0.45 + y * 0.32,
            Math.cos(t) * 1.15,
          )
          .project(camera);
        ctx.lineTo(((point.x + 1) * w) / 2, ((1 - point.y) * h) / 2);
      }
      ctx.strokeStyle =
        j % 4 === 0 ? "rgba(255,255,255,.8)" : "rgba(109,63,199,.19)";
      ctx.lineWidth = 0.85;
      ctx.stroke();
    }
  }
  new ResizeObserver(() => {
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    const ratio = Math.min(devicePixelRatio, 2);
    canvas.width = w * ratio;
    canvas.height = h * ratio;
    ctx.scale(ratio, ratio);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    paint();
  }).observe(canvas);
  const state = { x: 0, y: 0 };
  document.querySelector(".hero").addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    gsap.to(state, {
      x: e.clientX / innerWidth - 0.5,
      y: e.clientY / innerHeight - 0.5,
      overwrite: true,
      duration: 0.55,
      onUpdate() {
        x = state.x;
        y = state.y;
        paint();
      },
    });
  });
}
