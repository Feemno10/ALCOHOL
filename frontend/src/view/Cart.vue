<template>
  <div class="min-h-screen bg-gradient-to-br from-zinc-900 via-black to-zinc-900 text-white">

    <div class="max-w-6xl mx-auto p-8">

      <h1 class="text-3xl font-bold mb-8">
        🛒 ตะกร้าสินค้า
      </h1>

      <!-- ไม่มีสินค้า -->
      <div v-if="cart.length === 0" class="text-gray-400">
        ไม่มีสินค้าในตะกร้า
      </div>

      <!-- รายการสินค้า -->
      <div v-else class="space-y-4">

        <div
          v-for="item in cart"
          :key="item.cart_item_id"
          class="flex items-center justify-between bg-white/5 p-4 rounded-xl border border-white/10"
        >

          <!-- LEFT -->
          <div class="flex items-center gap-4">

            <img
              :src="getImage(item.image_url)"
              class="w-16 h-16 object-cover rounded-lg"
              @error="imageError"
            />

            <div>
              <p class="font-semibold">
                {{ item.product_name }}
              </p>

              <p class="text-amber-400">
                {{ formatPrice(item.price) }} บาท
              </p>
            </div>

          </div>

          <!-- จำนวน -->
          <div class="flex items-center gap-3">

            <button
              @click="updateQty(item, item.quantity - 1)"
              class="px-3 py-1 bg-zinc-800 rounded hover:bg-zinc-700"
            >
              -
            </button>

            <span>{{ item.quantity }}</span>

            <button
              @click="updateQty(item, item.quantity + 1)"
              class="px-3 py-1 bg-zinc-800 rounded hover:bg-zinc-700"
            >
              +
            </button>

          </div>

          <!-- รวม -->
          <div class="w-40 text-right font-semibold">
            {{ formatPrice(item.total_price) }} บาท
          </div>

          <!-- ลบ -->
          <button
            @click="removeItem(item.cart_item_id)"
            class="text-red-400 hover:text-red-300"
          >
            ลบ
          </button>

        </div>

        <!-- รวมทั้งหมด -->
        <div class="text-right text-xl font-bold mt-6">
          รวมทั้งหมด : {{ formatPrice(grandTotal) }} บาท
        </div>

        <!-- ปุ่ม -->
        <div class="flex justify-between mt-6">

          <button
            @click="clearCart"
            class="border border-red-500 text-red-400 px-5 py-2 rounded-lg hover:bg-red-500 hover:text-white"
          >
            ล้างตะกร้า
          </button>

          <!-- ⭐ เพิ่ม Checkout -->
          <button
            @click="checkout"
            class="bg-amber-500 text-black px-6 py-2 rounded-lg font-semibold hover:bg-amber-400"
          >
            สั่งซื้อ
          </button>

        </div>

      </div>

    </div>

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useRouter } from "vue-router";   // ⭐ เพิ่ม
import api from "../services/api";

const cart = ref([]);
const router = useRouter(); // ⭐ เพิ่ม


// =======================
// format ราคา
// =======================
const formatPrice = (price) => {
  return Number(price).toLocaleString("th-TH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
};


// =======================
// FIX PATH รูป
// =======================
const getImage = (path) => {

  if (!path) return "/no-image.png";

  if (path.startsWith("http")) return path;

  if (path.startsWith("/uploads")) {
    return `http://localhost:3003${path}`;
  }

  return `http://localhost:3003/uploads/${path}`;
};


// =======================
// fallback รูป
// =======================
const imageError = (e) => {
  e.target.src = "/no-image.png";
};


// =======================
// โหลด cart
// =======================
const loadCart = async () => {
  try {
    const res = await api.get("/cart");
    cart.value = res.data;
  } catch (err) {
    console.error(err);
  }
};


// =======================
// รวมทั้งหมด
// =======================
const grandTotal = computed(() => {
  return cart.value.reduce((sum, item) => {
    return sum + Number(item.total_price);
  }, 0);
});


// =======================
// update qty
// =======================
const updateQty = async (item, newQty) => {

  if (newQty <= 0) return;

  try {
    await api.put(`/cart/${item.cart_item_id}`, {
      quantity: newQty
    });

    loadCart();

  } catch (err) {
    console.error(err);
  }
};


// =======================
// ลบสินค้า
// =======================
const removeItem = async (id) => {

  try {
    await api.delete(`/cart/${id}`);
    loadCart();
  } catch (err) {
    console.error(err);
  }
};


// =======================
// ล้าง cart
// =======================
const clearCart = async () => {

  try {
    await api.delete("/cart");
    loadCart();
  } catch (err) {
    console.error(err);
  }
};


// ⭐⭐ NEW CHECKOUT FUNCTION ⭐⭐
const checkout = async () => {

  try {

    await api.post("/order/checkout");

    alert("สั่งซื้อสำเร็จ 🎉");

    // ไปหน้า Orders
    router.push("/orders");

  } catch (err) {

    alert(err.response?.data?.message || "Checkout ผิดพลาด");

  }
};


onMounted(loadCart);
</script>
