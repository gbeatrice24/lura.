<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const isLogin = ref(true);
const isLoading = ref(false);
const errorMessage = ref("");
const generatedUsername = ref("");

const username = ref("");
const password = ref("");
const confirmPassword = ref("");

/*const resetForm = () => {
  errorMessage.value = "";
  password.value = "";
  confirmPassword.value = "";
  if (!isLogin.value) username.value = "";
};*/

const goToLoginWithGeneratedName = () => {
  isLogin.value = true;
  password.value = "";
  generatedUsername.value = "";
};

const goHome = async () => {
  router.push("/");
};

const handleSubmit = async () => {
  if (!isLogin.value && password.value !== confirmPassword.value) {
    errorMessage.value = "The passwords don't match!";
    return;
  }

  isLoading.value = true;
  errorMessage.value = "";

  const endpoint = isLogin.value ? "/api/auth/login" : "/api/auth/register";
  const apiUrl = `http://localhost:3000${endpoint}`;

  const payload = isLogin.value
    ? { username: username.value, password: password.value }
    : { password: password.value };

  try {
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Internal error");
    }

    if (isLogin.value) {
      localStorage.setItem("lura_token", data.token);
      localStorage.setItem("lura_username", data.user.username);

      router.push("/");
    } else {
      generatedUsername.value = data.user.username;
      username.value = data.user.username;
    }
  } catch (error: any) {
    errorMessage.value = error.message;
  } finally {
    isLoading.value = false;
  }
};
</script>

<template>
  <h1
    @click="goHome"
    class="fixed top-15 md:top-24 left-1/2 -translate-x-1/2 z-50 text-7xl md:text-8xl font-bold leading-none cursor-pointer"
  >
    lura.
  </h1>

  <div
    class="flex justify-center items-center min-h-[80vh] px-[20px] pb-[20px] pt-[50%] md:pt-[40%]"
  >
    <div
      style="--glow: #9eb0a8"
      :class="[
        'relative w-full rounded-[28px] p-6 flex flex-col cursor-pointer hover:z-10',
        'text-gray-200 border border-[color-mix(in_srgb,var(--glow)_28%,rgba(255,255,255,0.1))]',
        'bg-[radial-gradient(ellipse_at_top,color-mix(in_srgb,var(--glow)_35%,transparent),color-mix(in_srgb,var(--glow)_10%,rgba(255,255,255,0.04))_85%)]',
        'shadow-[inset_0_0_28px_color-mix(in_srgb,var(--glow)_18%,transparent)]',
        'transition-all duration-300 hover:scale-[1.02] hover:border-[color-mix(in_srgb,var(--glow)_55%,rgba(255,255,255,0.2))]',
        'hover:shadow-[0_0_30px_color-mix(in_srgb,var(--glow)_35%,transparent),inset_0_0_35px_color-mix(in_srgb,var(--glow)_25%,transparent)]',
      ]"
    >
      <div
        class="flex justify-around mb-[30px] border-b-2 border-b-[color:var(--border-color,#eaeaea)]"
      >
        <h2
          class="text-[1.2rem] cursor-pointer pb-[10px] transition-all duration-300 ease-[ease] select-none"
          :class="isLogin ? 'text-white' : 'text-[#9eb0a8]'"
          @click="isLogin = true"
        >
          Log in
        </h2>
        <h2
          class="text-[1.2rem] cursor-pointer pb-[10px] transition-all duration-300 ease-[ease] select-none"
          :class="!isLogin ? 'text-white' : 'text-[#9eb0a8]'"
          @click="isLogin = false"
        >
          Sign up
        </h2>
      </div>

      <div
        v-if="generatedUsername"
        class="text-center flex flex-col gap-[20px]"
      >
        <h3>Welcome to lura.</h3>
        <p class="text-[#d9534f] text-[0.9rem] leading-[1.4]">
          This is your generated username:
          <strong>Please write it down in a secure place!</strong> If you forget
          your log in credentials you can't recover your account!
        </p>
        <div
          class="bg-[#f4f4f4] p-[20px] rounded-[8px] text-[1.5rem] font-bold tracking-[1px] text-[#222] border-2 border-dashed border-[#ccc]"
        >
          {{ generatedUsername }}
        </div>
        <button
          class="bg-[color:var(--text-main,#222)] text-[#fff] border-none rounded-[8px] p-[14px] text-[1rem] font-semibold cursor-pointer transition-opacity duration-200 mt-[10px] enabled:hover:opacity-80 disabled:bg-[#aaa] disabled:cursor-not-allowed"
          @click="goToLoginWithGeneratedName"
        >
          Go To Login
        </button>
      </div>

      <form
        v-else
        @submit.prevent="handleSubmit"
        class="flex flex-col gap-[20px]"
      >
        <div v-if="isLogin" class="flex flex-col gap-[8px]">
          <label class="text-[0.9rem] font-semibold text-[#555]"
            >Secret username</label
          >
          <input
            type="text"
            v-model="username"
            placeholder="ex. SilentFox891"
            required
            class="py-[12px] px-[16px] bg-[#9eb0a8]/30 border-2 border-transparent rounded-[15px] text-[1rem] outline-none transition-[border-color] duration-200 focus:border-[color-mix(in_srgb,var(--glow)_28%,rgba(255,255,255,0.1))]"
          />
        </div>

        <div class="flex flex-col gap-[8px]">
          <label class="text-[0.9rem] font-semibold text-[#555]"
            >Password</label
          >
          <input
            type="password"
            v-model="password"
            placeholder="At least 6 characters"
            required
            minlength="6"
            class="py-[12px] px-[16px] bg-[#9eb0a8]/30 border-2 border-transparent rounded-[15px] text-[1rem] outline-none transition-[border-color] duration-200 focus:border-[color-mix(in_srgb,var(--glow)_28%,rgba(255,255,255,0.1))]"
          />
        </div>

        <div v-if="!isLogin" class="flex flex-col gap-[8px]">
          <label class="text-[0.9rem] font-semibold text-[#555]"
            >Confirm password</label
          >
          <input
            type="password"
            v-model="confirmPassword"
            placeholder="Please write your password again!"
            required
            class="py-[12px] px-[16px] bg-[#9eb0a8]/30 border-2 border-transparent rounded-[15px] text-[1rem] outline-none transition-[border-color] duration-200 focus:border-[color-mix(in_srgb,var(--glow)_28%,rgba(255,255,255,0.1))]"
          />
        </div>

        <div
          v-if="errorMessage"
          class="text-[#d9534f] text-[0.9rem] text-center"
        >
          {{ errorMessage }}
        </div>

        <button
          type="submit"
          class="bg-[color:var(--text-main,#222)] text-[#fff] border-none rounded-[8px] p-[14px] text-[1rem] font-semibold cursor-pointer transition-opacity duration-200 mt-[10px] enabled:hover:opacity-80 disabled:bg-[#aaa] disabled:cursor-not-allowed"
          :disabled="isLoading"
        >
          {{ isLoading ? "Loading..." : isLogin ? "Login" : "Signup" }}
        </button>
      </form>
    </div>
  </div>
</template>
