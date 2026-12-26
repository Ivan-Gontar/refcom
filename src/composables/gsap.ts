import { ref, computed } from "vue";
import type { Ref, ComputedRef } from "vue";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { CSSPlugin } from "gsap/CSSPlugin";
import type {
  UseGsap,
  UseGsapForList,
  UseGsapTrembleElement,
  UseGsapPopUp,
} from "../types";
import { nextTick } from "process";

gsap.registerPlugin(ScrollTrigger, SplitText, CSSPlugin);

export function useGsap(): UseGsap {
  const context: Ref = ref();
  const gsapElements = (
    start: string = "",
    arr: ComputedRef[] = new Array(),
    objFrom: object = new Object(),
    objTo: object = new Object()
  ): void =>
    nextTick(() => {
      const elements: string[] = gsap.utils.toArray(start);
      gsap.from(arr, {
        scrollTrigger: {
          trigger: elements,
          start: "top 75%",
          end: "bottom center",
        },
        ...objFrom,
      });
      if (objTo) {
        gsap.to(arr, {
          scrollTrigger: { trigger: elements },
          ...objTo,
        });
      }
    });
  return { gsap, context, gsapElements };
}

export function useGsapForList(): UseGsapForList {
  const gsapListElements = (element: HTMLAllCollection[]): any => {
    gsap.utils.toArray(element).forEach((el): void => {
      gsap.from(el as HTMLElement, {
        opacity: 0.5,
        y: 150,
        rotate: -10,
        stagger: 0.75,
        scale: 0.75,
        duration: 0.5,
        scrollTrigger: {
          trigger: el as HTMLElement,
          start: "top bottom",
          end: "bottom 20%",
          toggleActions: "play none none reverse",
        },
      });
    });
  };
  const stopTriggerProcess = computed(() =>
    ScrollTrigger.getAll().forEach((state: ScrollTrigger): void => state.kill())
  );
  return { gsapListElements, stopTriggerProcess };
}

export function useGsapTrembleElement(): UseGsapTrembleElement {
  const gsapTrembleElement = (element: HTMLAllCollection[]): any => {
    gsap.utils.toArray(element).forEach((el): void => {
      gsap.from(el as HTMLElement, {
        x: "+=2.5",
        y: "+=2.5",
        color: "#004437",
        scale: 1.05,
        fontWeight: 600,
        transformOrigin: "50% 50%",
        yoyo: true,
        repeat: -1,
        repeatDelay: 2.5,
        duration: 0.5,
        ease: "slow",
      });
    });
  };
  return { gsapTrembleElement };
}

export function useGsapPopUp(): UseGsapPopUp {
  const timeline: Ref = ref(null);

  const play: ComputedRef = computed(() => {
    timeline.value.restart();
  });

  const pause: ComputedRef = computed(() => {
    timeline.value.reverse();
  });

  const gsapPopUp = (popup: HTMLElement | null, obj: Ref<object>) => {
    const tl = gsap.timeline({
      paused: true,
    });

    gsap.utils.toArray(popup).forEach((el): void => {
      tl.to(el ? el : null, {
        ...obj,
      });
    });

    timeline.value = tl;
  };

  return { gsapPopUp, play, pause, timeline };
}

export function useGsapСompleteProjects() {
  const context: Ref = ref();
  const gsapСompleteProjects = (elements: HTMLAllCollection): void => {
    document.fonts.ready
      .then(() => {
        let tl = gsap.timeline();

        tl.set(elements, { opacity: 1 });

        const split: Ref = ref(SplitText.create(elements, { type: "lines" }));

        tl.from(split.value.lines, {
          y: 20,
          autoAlpha: 0,
          stagger: 0.25,
        });
      })
      .catch((err) => console.log(err));
  };
  return { gsapСompleteProjects, context, gsap };
}
