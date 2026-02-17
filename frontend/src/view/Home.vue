<template>
  <div class="min-h-screen bg-gradient-to-br from-zinc-900 via-black to-zinc-900">

    <!-- Glow Effect -->
    <div class="absolute top-0 left-0 w-96 h-96 bg-amber-500/20 blur-3xl"></div>
    <div class="absolute bottom-0 right-0 w-96 h-96 bg-red-500/20 blur-3xl"></div>

    <div class="relative z-10">

      <!-- Navbar -->
      <nav class="bg-black/60 backdrop-blur-md border-b border-white/10">
        <div class="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

          <h1 class="text-2xl font-semibold text-amber-400 tracking-widest">
            🍷 ALCOHOL LOUNGE
          </h1>

          <div class="flex gap-3">

            <template v-if="isLoggedIn()">

              <router-link
                to="/cart"
                class="px-4 py-2 rounded-lg bg-amber-500 text-black font-semibold hover:bg-amber-400 transition"
              >
                Cart
              </router-link>

              <button
                @click="logout"
                class="px-4 py-2 rounded-lg border border-red-500 text-red-400 hover:bg-red-500 hover:text-white transition"
              >
                Logout
              </button>

            </template>

            <template v-else>

              <router-link
                to="/login"
                class="px-4 py-2 rounded-lg bg-amber-500 text-black font-semibold hover:bg-amber-400 transition"
              >
                Login
              </router-link>

              <router-link
                to="/register"
                class="px-4 py-2 rounded-lg border border-amber-500 text-amber-400 hover:bg-amber-500 hover:text-black transition"
              >
                Register
              </router-link>

            </template>

          </div>

        </div>
      </nav>

      <!-- Content -->
      <div class="max-w-7xl mx-auto p-8">

        <h2 class="text-3xl font-semibold text-white mb-8 tracking-wide">
          🍾 Premium Collection
        </h2>

        <!-- Filter Category -->
        <div class="mb-6 flex items-center gap-3">

          <label class="text-gray-300">Filter :</label>

          <select
            v-model="selectedCategory"
            class="bg-black/60 border border-white/10 text-white px-4 py-2 rounded-lg"
          >
            <option value="">All</option>

            <option
              v-for="cat in categories"
              :key="cat.category_id"
              :value="cat.category_id"
            >
              {{ cat.name }}
            </option>

          </select>

        </div>

        <!-- Loading -->
        <div v-if="loading" class="text-center text-gray-400">
          Loading...
        </div>

        <!-- Product Grid -->
        <div
          v-else
          class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8"
        >

          <div
            v-for="product in filteredProducts"
            :key="product.product_id"
            class="bg-white/5 border border-white/10 backdrop-blur-lg
                   rounded-2xl p-4 flex flex-col
                   hover:border-amber-500 hover:shadow-amber-500/20
                   hover:shadow-xl transition duration-300"
          >

            <!-- Image -->
            <img
              :src="getImage(product.image_url)"
              class="w-full h-52 object-cover rounded-xl transition duration-300 hover:scale-105"
            />

            <!-- Info -->
            <h3 class="mt-4 text-lg font-semibold text-white">
              {{ product.product_name }}
            </h3>

            <p class="text-amber-400 font-semibold mt-1">
              {{ product.price }} บาท
            </p>

            <p class="text-gray-400 text-sm">
              Stock : {{ product.stock }}
            </p>

            <!-- Button -->
            <button
              @click="addToCart(product.product_id)"
              class="mt-auto mt-4 bg-amber-500 text-black py-2 rounded-lg
                     hover:bg-amber-400 font-semibold transition"
            >
              เพิ่มลงตะกร้า
            </button>

          </div>

        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import api from "../services/api";
import { useRouter } from "vue-router";

const router = useRouter();

const products = ref([]);
const categories = ref([]);
const selectedCategory = ref("");
const loading = ref(true);


// =======================
// แปลง path รูปภาพ
// =======================
const getImage = (path) => {

  if (!path) return "/no-image.png";

  if (path.startsWith("http")) return path;

  return `http://localhost:3003${path}`;
};


// =======================
// เช็ค Login
// =======================
const isLoggedIn = () => {
  return !!localStorage.getItem("token");
};


// =======================
// โหลดสินค้า
// =======================
const loadProducts = async () => {
  try {

    const res = await api.get("/products");
    products.value = Array.isArray(res.data) ? res.data : [];

  } catch (err) {
    console.error(err);
  }
};


// =======================
// โหลด Category
// =======================
const loadCategories = async () => {
  try {

    const res = await api.get("/category");
    categories.value = Array.isArray(res.data) ? res.data : [];

  } catch (err) {
    console.error(err);
  }
};


// =======================
// Filter Product
// =======================
const filteredProducts = computed(() => {

  if (!selectedCategory.value) return products.value;

  return products.value.filter(
    p => p.category_id == selectedCategory.value
  );
});


// =======================
// เพิ่มสินค้าใส่ Cart
// =======================
const addToCart = async (product_id) => {

  if (!isLoggedIn()) {
    alert("กรุณาเข้าสู่ระบบก่อน");
    router.push("/login");
    return;
  }

  try {

    await api.post("/cart", { product_id });
    alert("เพิ่มสินค้าแล้ว");

  } catch (err) {
    console.error(err);
    alert("เพิ่มสินค้าไม่สำเร็จ");
  }
};


// =======================
// Logout
// =======================
const logout = () => {
  localStorage.removeItem("token");
  window.location.href = "/";
};


onMounted(async () => {
  await Promise.all([
    loadProducts(),
    loadCategories()
  ]);

  loading.value = false;
});
</script>
