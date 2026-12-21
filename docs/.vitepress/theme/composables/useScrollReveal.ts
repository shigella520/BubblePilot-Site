import { onBeforeUnmount, onMounted, ref } from "vue";

export function useScrollReveal(rootSelector = ".bp-home-root") {
  const scrollProgress = ref(0);
  let observer: IntersectionObserver | null = null;
  let onScroll: (() => void) | null = null;

  onMounted(() => {
    const root = document.querySelector(rootSelector) ?? document;
    const targets = Array.from(root.querySelectorAll<HTMLElement>(".bp-reveal"));

    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              const el = entry.target as HTMLElement;
              const delay = el.dataset.delay;
              if (delay) {
                el.style.transitionDelay = `${delay}ms`;
              }
              el.classList.add("is-visible");
              observer?.unobserve(el);
            }
          }
        },
        { threshold: 0.08, rootMargin: "0px 0px -36px 0px" },
      );

      for (const el of targets) {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.95) {
          el.classList.add("is-visible");
        } else {
          observer.observe(el);
        }
      }
    } else {
      for (const el of targets) {
        el.classList.add("is-visible");
      }
    }

    onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      scrollProgress.value =
        docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  });

  onBeforeUnmount(() => {
    observer?.disconnect();
    if (onScroll) {
      window.removeEventListener("scroll", onScroll);
    }
  });

  return { scrollProgress };
}
