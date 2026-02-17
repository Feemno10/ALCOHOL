import { createRouter, createWebHistory } from "vue-router";

import Login from "../view/Login.vue";
import Register from "../view/Register.vue";
import Home from "../view/Home.vue";
import AdminDashboard from "../admin/AdminDashboard.vue";
import Cart from "../view/Cart.vue";

import Orders from "../view/Orders.vue";
import OrderDetail from "../view/OrderDetail.vue";

const routes = [
  {
    path: "/",
    component: Home
  },
  {
    path: "/login",
    component: Login
  },
  {
    path: "/register",
    component: Register
  },

  // ⭐ เพิ่ม Cart
  {
    path: "/cart",
    component: Cart,
    meta: { requiresAuth: true }
  },
  {
  path: "/orders",
  component: Orders
},
{
  path: "/orders/:id",
  component: OrderDetail
},

  {
    path: "/admin",
    component: AdminDashboard,
    meta: { requiresAdmin: true }
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});


router.beforeEach((to, from, next) => {

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  // ✅ ต้อง login ก่อน
  if (to.meta.requiresAuth && !token) {
    return next("/login");
  }

  // ✅ Admin only
  if (to.meta.requiresAdmin) {

    if (!token) return next("/login");

    if (user?.role !== "admin") return next("/");
  }

  next();
});

export default router;
