import { createRouter, createWebHistory } from "vue-router";
import HomePage from "./pages/HomePage.vue";
import EvaluatePage from "./pages/EvaluatePage.vue";
import MapPage from "./pages/MapPage.vue";
import PortfolioPage from "./pages/PortfolioPage.vue";
import IndustryPage from "./pages/IndustryPage.vue";
import PassportPage from "./pages/PassportPage.vue";

const routes = [
  { path: "/", name: "home", component: HomePage },
  { path: "/evaluate", name: "evaluate", component: EvaluatePage },
  { path: "/map", name: "map", component: MapPage },
  { path: "/portfolio", name: "portfolio", component: PortfolioPage },
  { path: "/industry", name: "industry", component: IndustryPage },
  { path: "/passport", name: "passport", component: PassportPage }
];

export default createRouter({
  history: createWebHistory(),
  routes
});
