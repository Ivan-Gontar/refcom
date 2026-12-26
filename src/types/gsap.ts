import type { Ref, ComputedRef } from "vue";
import type { TargetCards } from "./target";

export interface CircleImage {
  large: string;
  small: string;
}

export interface CircleSector {
  large: string;
  small: {
    top: string;
    center: string;
    bottom: string;
  };
}

export interface AnimatedCircleType<T, S> extends TargetCards<T> {
  sector: S;
}

// Composable GSAP типы
export interface UseGsap {
  gsap: GSAP;
  context: Ref;
  gsapElements: Function;
}

export interface UseGsapForList {
  gsapListElements: Function;
  stopTriggerProcess: ComputedRef;
}

export interface UseGsapTrembleElement {
  gsapTrembleElement: Function;
}

export interface UseGsapPopUp {
  gsapPopUp: Function;
  play: ComputedRef;
  pause: ComputedRef;
  timeline?: Ref;
}
