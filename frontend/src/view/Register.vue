<template>
  <div
    class="min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat"
    style="background-image: url('https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=3840');"
  >
    <!-- Overlay -->
    <div class="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>

    <!-- Register Card -->
    <div
      class="relative w-96 p-8 rounded-2xl shadow-2xl
             bg-white/10 backdrop-blur-md border border-white/20"
    >
      <h2 class="text-2xl font-semibold text-white text-center mb-6 tracking-wide">
        🍸 Drink House Register
      </h2>

      <!-- First Name -->
      <input
        v-model="firstName"
        placeholder="First Name"
        class="w-full p-3 mb-4 rounded-lg
               bg-white/20 text-white placeholder-gray-300
               border border-white/30
               focus:outline-none focus:ring-2 focus:ring-amber-400"
      />

      <!-- Last Name -->
      <input
        v-model="lastName"
        placeholder="Last Name"
        class="w-full p-3 mb-4 rounded-lg
               bg-white/20 text-white placeholder-gray-300
               border border-white/30
               focus:outline-none focus:ring-2 focus:ring-amber-400"
      />

      <!-- Email -->
      <input
        v-model="email"
        placeholder="Email"
        class="w-full p-3 mb-4 rounded-lg
               bg-white/20 text-white placeholder-gray-300
               border border-white/30
               focus:outline-none focus:ring-2 focus:ring-amber-400"
      />

      <!-- Password -->
      <input
        v-model="password"
        type="password"
        placeholder="Password"
        class="w-full p-3 mb-4 rounded-lg
               bg-white/20 text-white placeholder-gray-300
               border border-white/30
               focus:outline-none focus:ring-2 focus:ring-amber-400"
      />

      <!-- Confirm Password -->
      <input
        v-model="confirm"
        type="password"
        placeholder="Confirm Password"
        class="w-full p-3 mb-5 rounded-lg
               bg-white/20 text-white placeholder-gray-300
               border border-white/30
               focus:outline-none focus:ring-2 focus:ring-amber-400"
      />

      <!-- Register Button -->
      <button
        @click="register"
        class="w-full p-3 rounded-lg
               bg-amber-500 hover:bg-amber-600
               text-black font-semibold
               transition duration-300"
      >
        Register
      </button>

      <!-- Divider -->
      <div class="flex items-center my-5">
        <div class="flex-1 border-t border-white/30"></div>
        <span class="px-3 text-sm text-gray-300">หรือ</span>
        <div class="flex-1 border-t border-white/30"></div>
      </div>

      <!-- Back Login -->
      <button
        @click="goLogin"
        class="w-full p-3 rounded-lg
               border border-white/40 text-white
               hover:bg-white/20
               transition duration-300"
      >
        กลับไป Login
      </button>

    </div>
  </div>
</template>

<script setup>
import api from "../services/api";
import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const firstName = ref("");
const lastName = ref("");
const email = ref("");
const password = ref("");
const confirm = ref("");

const register = async () => {
  try {
    await api.post("/auth/register", {
      email: email.value,
      password: password.value,
      confirm_password: confirm.value,
      first_name: firstName.value,
      last_name: lastName.value
    });

    alert("สมัครสมาชิกสำเร็จ 🎉");
    router.push("/login");

  } catch (err) {
    alert(err.response?.data?.message || "Register failed");
  }
};

const goLogin = () => {
  router.push("/login");
};
</script>
