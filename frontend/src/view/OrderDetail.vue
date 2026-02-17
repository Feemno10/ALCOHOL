<script setup>
import { ref, onMounted } from "vue";
import api from "../services/api";
import { useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();

const orderItems = ref([]);

// ======================
// โหลดรายละเอียด order
// ======================
const fetchDetail = async () => {
  try {
    const res = await api.get(`/order/${route.params.id}`);

    console.log("ORDER DATA => ", res.data);

    orderItems.value = res.data || [];

  } catch (err) {
    console.error(err);
  }
};

// ======================
// ปุ่มกลับหน้าหลัก
// ======================
const goHome = () => {
  router.push("/");
};

// ======================
// format ราคา
// ======================
const formatPrice = (price) => {
  return Number(price || 0).toLocaleString("th-TH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
};

// ======================
// รวมราคาทั้ง order
// ======================
const grandTotal = () => {
  return orderItems.value.reduce((sum, item) => {
    return sum + (Number(item.price) * Number(item.quantity));
  }, 0);
};

// ======================
// แก้ path รูป
// ======================
const getImage = (item) => {

  const path =
    item.image ||
    item.image_url ||
    item.product_image ||
    item.product?.image;

  if (!path) return "https://via.placeholder.com/150";

  if (path.startsWith("http")) return path;

  return `http://localhost:3003${path}`;
};

onMounted(fetchDetail);
</script>


<template>
  <div class="min-h-screen bg-gradient-to-br from-zinc-900 via-black to-zinc-900 text-white">

    <div class="max-w-5xl mx-auto p-8">

      <!-- Header -->
      <h1 class="text-3xl font-bold mb-4">
        📦 รายละเอียด Order #{{ route.params.id }}
      </h1>

      <!-- ปุ่มกลับ -->
      <div class="mb-8">
        <button
          @click="goHome"
          class="flex items-center gap-2 
                 bg-gradient-to-r from-amber-400 to-orange-500 
                 text-black font-semibold px-5 py-2 
                 rounded-lg hover:scale-105 transition"
        >
          ⬅ กลับหน้าหลัก
        </button>
      </div>

      <!-- ไม่มีสินค้า -->
      <div v-if="orderItems.length === 0" class="text-gray-400">
        ไม่มีสินค้าในคำสั่งซื้อ
      </div>


      <!-- รายการสินค้า -->
      <div v-else class="space-y-4">

        <div
          v-for="item in orderItems"
          :key="item.order_item_id"
          class="flex items-center justify-between 
                 bg-white/5 p-4 rounded-xl 
                 border border-white/10"
        >

          <!-- LEFT -->
          <div class="flex items-center gap-4">

            <img
              :src="getImage(item)"
              class="w-20 h-20 object-cover rounded-lg"
              @error="$event.target.src='https://via.placeholder.com/150'"
            />

            <div>
              <p class="font-semibold">
                {{ item.name || item.product_name }}
              </p>

              <p class="text-gray-400">
                ราคา {{ formatPrice(item.price) }} บาท
              </p>

              <p class="text-gray-400">
                จำนวน {{ item.quantity }}
              </p>
            </div>

          </div>


          <!-- รวม -->
          <div class="text-amber-400 font-semibold">
            {{ formatPrice(item.price * item.quantity) }} บาท
          </div>

        </div>


        <!-- รวมทั้งหมด -->
        <div class="text-right text-xl font-bold mt-6">
          รวมทั้งหมด : {{ formatPrice(grandTotal()) }} บาท
        </div>

      </div>

    </div>

  </div>
</template>
