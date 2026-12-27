(() => {
  "use strict";
  const root = document.documentElement;
  root.classList.add("js"); // runs in <head>, before the page is drawn

  const init = () => {

    // Header border once the page has scrolled
    const header = document.querySelector("[data-header]");
    const onScroll = () => header?.classList.toggle("is-scrolled", window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Mobile navigation
    const toggle = document.querySelector("[data-nav-toggle]");
    const nav = document.querySelector("[data-nav]");
    if (toggle && nav) {
      const label = toggle.querySelector("[data-nav-toggle-label]");
      const setOpen = (open) => {
        toggle.setAttribute("aria-expanded", String(open));
        nav.classList.toggle("is-open", open);
        document.body.classList.toggle("nav-open", open);
        label.textContent = open ? "Close" : "Menu";
        // Keep keyboard and screen-reader focus inside the open menu
        document.querySelectorAll("main, .site-footer").forEach((el) => { el.inert = open; });
      };
      toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
      nav.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && nav.classList.contains("is-open")) { setOpen(false); toggle.focus(); }
      });
      window.matchMedia("(min-width: 861px)").addEventListener("change", () => setOpen(false));
    }

    // Active navigation indicator: the last section whose top has passed 40% of the screen
    const links = [...document.querySelectorAll("[data-section]")];
    const sections = links.map((a) => document.getElementById(a.dataset.section)).filter(Boolean);
    if (sections.length) {
      const update = () => {
        const line = window.innerHeight * 0.4;
        const atEnd = window.innerHeight + window.scrollY >= root.scrollHeight - 2;
        const current = atEnd ? sections.at(-1) : sections.filter((s) => s.getBoundingClientRect().top <= line).at(-1);
        links.forEach((a) => {
          if (a.dataset.section === current?.id) a.setAttribute("aria-current", "location");
          else a.removeAttribute("aria-current");
        });
      };
      window.addEventListener("scroll", update, { passive: true });
      window.addEventListener("resize", update);
      update();
    }

    // Reveal on scroll, skipped for reduced motion
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduceMotion && "IntersectionObserver" in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      }, { rootMargin: "0px 0px -8% 0px" });
      document.querySelectorAll("[data-reveal]").forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight) return;
        el.classList.add("reveal");
        observer.observe(el);
      });
    }

    // Hero layer stack
    const system = document.querySelector("[data-system]");
    if (system) {
      const captions = {
        interface: "Interface: what people see and touch.",
        services: "Services: the rules and logic behind each request.",
        data: "Data: what the application needs to remember.",
        system: "System: the machine and tools it all runs on."
      };
      const caption = system.querySelector("[data-caption]");
      const initial = caption.textContent;
      const keys = [...system.querySelectorAll("[data-layer-key]")];
      let pinned = null;
      const show = (name) => {
        system.classList.toggle("has-focus", Boolean(name));
        system.querySelectorAll("[data-layer]").forEach((l) => l.classList.toggle("is-active", l.dataset.layer === name));
        caption.textContent = name ? captions[name] : initial;
      };
      keys.forEach((key) => {
        const name = key.dataset.layerKey;
        key.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") show(name); });
        key.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") show(pinned); });
        key.addEventListener("click", () => {
          pinned = pinned === name ? null : name;
          keys.forEach((k) => k.setAttribute("aria-pressed", String(k.dataset.layerKey === pinned)));
          show(pinned);
        });
      });
    }

    // Contact form: never claims to send until a backend is connected
    const form = document.querySelector("[data-contact-form]");
    if (form && form.dataset.connected !== "true") {
      const result = form.querySelector("[data-form-result]");
      form.querySelector("[type=submit]").disabled = false;
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        result.textContent = "Your message was not sent: this form isn't connected yet. Please use the email link instead.";
      });
    }
  };

  document.addEventListener("DOMContentLoaded", init);
})();
