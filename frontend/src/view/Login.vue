<template>
  <div
    class="min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat"
    style="background-image: url('https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=3840');"
  >
    <!-- Overlay -->
    <div class="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>

    <!-- Login Card -->
    <div
      class="relative w-96 p-8 rounded-2xl shadow-2xl
             bg-white/10 backdrop-blur-md border border-white/20"
    >
      <h2 class="text-2xl font-semibold text-white text-center mb-6 tracking-wide">
        🍷 Drink House Login
      </h2>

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
        class="w-full p-3 mb-5 rounded-lg
               bg-white/20 text-white placeholder-gray-300
               border border-white/30
               focus:outline-none focus:ring-2 focus:ring-amber-400"
      />

      <!-- Login Button -->
      <button
        @click="login"
        class="w-full p-3 rounded-lg
               bg-amber-500 hover:bg-amber-600
               text-black font-semibold
               transition duration-300"
      >
        Login
      </button>

      <!-- Divider -->
      <div class="flex items-center my-5">
        <div class="flex-1 border-t border-white/30"></div>
        <span class="px-3 text-sm text-gray-300">หรือ</span>
        <div class="flex-1 border-t border-white/30"></div>
      </div>

      <!-- Register Button -->
      <button
        @click="goRegister"
        class="w-full p-3 rounded-lg
               border border-white/40 text-white
               hover:bg-white/20
               transition duration-300"
      >
        สมัครสมาชิก (Register)
      </button>
    </div>
  </div>
</template>

<script setup>
import api from "../services/api";
import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const email = ref("");
const password = ref("");

const login = async () => {
  try {

    const res = await api.post("/auth/login", {
      email: email.value,
      password: password.value
    });

    // ✅ Save token
    localStorage.setItem("token", res.data.token);

    // ✅ Save user
    localStorage.setItem("user", JSON.stringify(res.data.user));

    // ✅ Redirect ตาม role
    if (res.data.user.role === "admin") {
      router.push("/admin");
    } else {
      router.push("/");
    }

  } catch (err) {
    alert(err.response?.data?.message || "Login failed");
  }
};

const goRegister = () => {
  router.push("/register");
};
</script>

