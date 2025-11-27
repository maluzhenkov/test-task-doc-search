import DocumentSearchPage from "@/pages/document-search-page.vue";
import DefaultLayout from "@/layouts/default-layout.vue";
import NotFoundPage from "@/pages/not-found-page.vue";
import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      component: DefaultLayout,
      children: [
        {
          path: "",
          component: DocumentSearchPage,
        },
      ],
    },
    {
      path: "/:pathMatch(.*)*",
      component: NotFoundPage,
    },
  ],
  scrollBehavior() {
    return { top: 0 };
  },
});

router.onError((error, to) => {
  if (
    error.message.includes("Failed to fetch dynamically imported module") ||
    error.message.includes("Importing a module script failed")
  ) {
    window.location.href = to.fullPath;
  }
});

export default router;
