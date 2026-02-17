<template>
  <div class="min-h-screen bg-gradient-to-br from-zinc-900 via-black to-zinc-900 text-white">

    <div class="max-w-6xl mx-auto p-8">

      <h1 class="text-3xl font-bold mb-8">
        📦 รายการคำสั่งซื้อ
      </h1>

      <!-- ไม่มี order -->
      <div v-if="orders.length === 0" class="text-gray-400">
        ยังไม่มีคำสั่งซื้อ
      </div>

      <!-- ตาราง -->
      <div v-else class="overflow-x-auto">

        <table class="w-full border border-white/10 rounded-xl overflow-hidden">

          <thead class="bg-white/5">
            <tr>
              <th class="p-3 text-left">Order ID</th>
              <th class="p-3 text-left">วันที่</th>
              <th class="p-3 text-left">ราคา</th>
              <th class="p-3 text-left">สถานะ</th>
              <th class="p-3 text-left">รายละเอียด</th>
            </tr>
          </thead>

          <tbody>
            <tr
              v-for="order in orders"
              :key="order.order_id"
              class="border-t border-white/10 hover:bg-white/5"
            >
              <td class="p-3">
                #{{ order.order_id }}
              </td>

              <td class="p-3">
                {{ formatDate(order.created_at) }}
              </td>

              <td class="p-3 text-amber-400">
                {{ formatPrice(order.total_price) }} บาท
              </td>

              <td class="p-3">
                <span
                  class="px-3 py-1 rounded-lg text-sm"
                  :class="statusColor(order.status)"
                >
                  {{ order.status || "pending" }}
                </span>
              </td>

              <td class="p-3">
                <router-link
                  :to="`/orders/${order.order_id}`"
                  class="text-blue-400 hover:underline"
                >
                  ดูรายละเอียด
                </router-link>
              </td>

            </tr>
          </tbody>

        </table>

      </div>

    </div>

  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import api from "../services/api";

const orders = ref([]);


// =====================
// โหลด orders
// =====================
const loadOrders = async () => {
  try {

    const res = await api.get("/order/my-orders");

    orders.value = res.data || [];

  } catch (err) {
    console.error(err);
  }
};


// =====================
// format ราคา
// =====================
const formatPrice = (price) => {
  return Number(price).toLocaleString("th-TH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
};


// =====================
// format วันที่
// =====================
const formatDate = (date) => {
  return new Date(date).toLocaleString("th-TH");
};


// =====================
// สีสถานะ
// =====================
const statusColor = (status) => {

  if (!status) return "bg-yellow-500 text-black";

  switch (status) {

    case "pending":
      return "bg-yellow-500 text-black";

    case "paid":
      return "bg-green-500 text-black";

    case "shipping":
      return "bg-blue-500";

    case "completed":
      return "bg-purple-500";

    case "cancelled":
      return "bg-red-500";

    default:
      return "bg-gray-500";
  }
};


onMounted(loadOrders);
</script>
