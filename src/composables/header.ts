import { ref, onMounted, onUnmounted, computed } from "vue";
import type { Ref } from "vue";
import { storeToRefs } from "pinia";
import { MenuIcons } from "../types";
import type { MenuItems, MenuSubItem } from "../types";
import { RouteName } from "../types";
import { MENU_ITEMS } from "../constants/constants";
import { useHeaderStore } from "../stores";

export function useHeaderOnScroll() {
  const isScrolled = ref<boolean>(false);

  const handleScroll = (): void => {
    isScrolled.value = window.scrollY > 50;
  };

  onMounted((): void => window.addEventListener("scroll", handleScroll));

  onUnmounted((): void => window.removeEventListener("scroll", handleScroll));

  return { isScrolled };
}

export function useComputedIcon() {
  const { isScrolled } = useHeaderOnScroll();

  const clientWidth: Ref<number> = ref(window.innerWidth);

  const checkBreakPoint = computed((): boolean =>
    clientWidth.value > 1400 ? true : false
  );

  const updateClientWidth = (): number =>
    (clientWidth.value = window.innerWidth);

  onMounted((): void => window.addEventListener("resize", updateClientWidth));

  onUnmounted((): void =>
    window.removeEventListener("resize", updateClientWidth)
  );

  const computedIcon = computed(
    () =>
      (item: MenuItems): MenuIcons | undefined => {
        if (typeof item.icon === typeof MenuIcons) {
          if (isScrolled.value) {
            return item.icon?.SmallLg;
          } else {
            return item.icon?.LargeLg;
          }
        }
      }
  );
  return { clientWidth, computedIcon, checkBreakPoint };
}

export function useToggleSubmenu() {
  const menuItems = ref<MenuItems[]>(MENU_ITEMS);

  const headerStore = useHeaderStore();

  const { activeItemId, checkboxState } = storeToRefs(headerStore);

  const isLoginButton = computed((): number | undefined => {
    return menuItems.value.find((el) => el.exit)?.id;
  });

  const setActiveItem = computed(() => (id: number): void => {
    activeItemId.value = id === activeItemId.value ? null : id;

    id === isLoginButton.value ? (checkboxState.value = false) : null;
  });

  const getActiveItem = computed(() => (id: number): boolean => {
    return id === activeItemId.value && id !== isLoginButton.value;
  });

  // Отключить исчезновение нижней черты header и содержимого под ней при нажатии на "Войти" или "Назад"
  const toggleMenu = computed((): number | null => {
    return isLoginButton.value !== activeItemId.value
      ? activeItemId.value
      : null;
  });

  return {
    menuItems,
    activeItemId,
    setActiveItem,
    getActiveItem,
    toggleMenu,
    checkboxState,
  };
}

export function useSmallScreenItems() {
  const logoSmall = computed((): MenuIcons => {
    return MenuIcons.SmallLg;
  });

  return { logoSmall };
}

export function useMenuItemsRouting() {
  const { menuItems } = useToggleSubmenu();
  const getRouteName = computed(() => (item: MenuItems): string => {
    return item.slug === menuItems.value[3].slug
      ? RouteName.Media
      : RouteName.Statement;
  });

  const getIdName = computed(
    () =>
      (item: MenuItems, subItem: MenuSubItem): string | undefined => {
        return item.slug === menuItems.value[3].slug
          ? subItem.segment
          : item.slug;
      }
  );
  return { getRouteName, getIdName };
}
