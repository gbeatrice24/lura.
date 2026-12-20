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
      class="bg-[color:var(--card-bg,#ffffff)] border border-[color:var(--border-color,#eaeaea)] rounded-[16px] p-[40px] w-full max-w-[400px] shadow-[0_4px_20px_rgba(0,0,0,0.05)]"
    >
      <div
        class="flex justify-around mb-[30px] border-b-2 border-b-[color:var(--border-color,#eaeaea)]"
      >
        <h2
          class="text-[1.2rem] cursor-pointer pb-[10px] transition-all duration-300 ease-[ease] select-none"
          :class="
            isLogin
              ? 'text-[color:var(--text-main,#222)] border-b-2 border-b-[color:var(--text-main,#222)] -mb-[2px]'
              : 'text-[#888]'
          "
          @click="isLogin = true"
        >
          Log in
        </h2>
        <h2
          class="text-[1.2rem] cursor-pointer pb-[10px] transition-all duration-300 ease-[ease] select-none"
          :class="
            !isLogin
              ? 'text-[color:var(--text-main,#222)] border-b-2 border-b-[color:var(--text-main,#222)] -mb-[2px]'
              : 'text-[#888]'
          "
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
            class="py-[12px] px-[16px] border border-[#ccc] rounded-[8px] text-[1rem] outline-none transition-[border-color] duration-200 focus:border-[#555]"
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
            class="py-[12px] px-[16px] border border-[#ccc] rounded-[8px] text-[1rem] outline-none transition-[border-color] duration-200 focus:border-[#555]"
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
            class="py-[12px] px-[16px] border border-[#ccc] rounded-[8px] text-[1rem] outline-none transition-[border-color] duration-200 focus:border-[#555]"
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
