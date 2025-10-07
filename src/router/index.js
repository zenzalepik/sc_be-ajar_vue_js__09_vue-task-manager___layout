import { createRouter, createWebHistory } from "vue-router";
import Layout from "../layouts/Layout.vue";
import TasksPage from "../pages/TasksPage.vue";
import StatsPage from "../pages/StatsPage.vue";
import LoginPage from "../pages/LoginPage.vue";
import NotFoundPage from "../pages/NotFoundPage.vue";

const routes = [
  { path: "/login", component: LoginPage },
  {
    path: "/",
    component: Layout,
    children: [
      { path: "", redirect: "/tasks" },
      { path: "tasks", component: TasksPage, meta: { requiresAuth: true } },
      { path: "stats", component: StatsPage, meta: { requiresAuth: true } },
      { path: ":pathMatch(.*)*", name: "NotFound", component: NotFoundPage }
    ]
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, _, next) => {
  const isLoggedIn = localStorage.getItem("token");

  if (to.path === "/login" && isLoggedIn) {
    next("/tasks");
  } else if (to.meta.requiresAuth && !isLoggedIn) {
    next("/login");
  } else {
    next();
  }
});

export default router;
