import { ref, onMounted, onUnmounted, nextTick } from "vue";

export function useMarquee() {
  const marqueeContainer = ref<HTMLElement>();
  const marqueeContent = ref<HTMLElement>();
  let animationFrameId: number = 0;
  let animationSpeed: number = 0.5;
  let animationDistance: number = 0;

  const animateMarquee = (): void => {
    if (marqueeContainer.value && marqueeContent.value) {
      const contentWidth = marqueeContent.value?.offsetWidth * 4;

      if (animationDistance >= contentWidth) {
        animationDistance = 0;
      }
      animationDistance += animationSpeed;
      marqueeContent.value.style.transform = `translateX(-${animationDistance}px)`;
      animationFrameId = requestAnimationFrame(animateMarquee);
    }
  };

  onMounted((): void => {
    nextTick(() => {
      if (marqueeContainer.value && marqueeContent.value) {
        animationDistance = 0;
        animateMarquee();
      }
    });
  });

  onUnmounted((): void => {
    cancelAnimationFrame(animationFrameId);
  });
  return { marqueeContainer, marqueeContent };
}
