import { createRouter, createWebHistory } from "vue-router";
// Đảm bảo đường dẫn import đúng với vị trí file của bạn
import CollectionProtectors from "./components/glass protector/CollectionProtectors.vue";
import PrivacyProtectors from "./components/private glass protector/PrivacyProtectors.vue";
import ProductDetail from "./components/views/ProductDetail.vue";
import Checkout from "./components/views/Checkout.vue";
import Cartpage from "./components/views/Cartpage.vue";

const routes = [
  { path: '/iphone-protectors', component: CollectionProtectors },
  { path: '/samsung-protectors', component: CollectionProtectors },
  { path: '/pixel-protectors', component: CollectionProtectors },
  { path: '/shop-all', component: CollectionProtectors },

  { path: "/iphone-privacy-protectors", component: PrivacyProtectors },
  { path: "/samsung-privacy-protectors", component: PrivacyProtectors },
  { path: "/shop-all-privacy-protectors", component: PrivacyProtectors },
  {
    path: "/product/:id",
    name: "product-detail",
    component: ProductDetail,
  },
  {
    path: "/checkout",
    name: "checkout",
    component: Checkout,
  },
  {
    path: "/cart",
    name: "cart",
    component: Cartpage,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
