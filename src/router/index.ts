import {
  createRouter,
  createWebHistory,
  type RouteRecordRaw,
} from "vue-router";

import { RoutePath, RouteName } from "../types";

const routes: Array<RouteRecordRaw> = [
  {
    path: RoutePath.Home,
    name: RouteName.Home,
    component: () =>
      import(/* webpackChunkName: "home" */ "../views/HomePage.vue"),
  },
  {
    path: RoutePath.Registration,
    name: RouteName.Registration,
    component: () =>
      import(
        /* webpackChunkName: "registration" */ "../views/RegistrationForm.vue"
      ),
  },
  {
    path: RoutePath.Claim,
    name: RouteName.Claim,
    component: () =>
      import(/* webpackChunkName: "claim" */ "../views/ClaimForm.vue"),
  },
  {
    path: `${RoutePath.Media}:id?`,
    name: RouteName.Media,
    component: () =>
      import(/* webpackChunkName: "media" */ "../views/Media.vue"),
  },
  {
    path: `${RoutePath.Statement}:id`,
    name: RouteName.Statement,
    components: {
      default: () =>
        import(/* webpackChunkName: "statement" */ "../views/Statement.vue"),
      registration: () =>
        import(
          /* webpackChunkName: "registration" */ "../views/RegistrationForm.vue"
        ),
    },
    props: true,
  },
  {
    path: "/:pathMatch(.*)*", // Matches any path
    name: RouteName.NotFound,
    component: () =>
      import(/* webpackChunkName: "404" */ "../views/NotFound.vue"),
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, _from, savedPosition) {
    return new Promise((resolve) => {
      setTimeout(() => {
        if (to.hash) {
          resolve({ el: to.hash, top: 300, behavior: "smooth" });
        } else {
          savedPosition
            ? resolve(savedPosition)
            : resolve({ top: 0, left: 0, behavior: "smooth" });
        }
      }, 550);
    });
  },
});

export default router;
