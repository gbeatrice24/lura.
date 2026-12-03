<template>
  <div class="min-h-screen bg-[#070b09] text-white">
    <div
      class="min-h-screen flex flex-col items-center px-6 py-12 opacity-0 transition-opacity duration-2000"
      :class="{ 'opacity-100': loaded }"
    >
      <h1 class="text-[96px] font-bold">lura.</h1>
      <h2 class="mt-8 text-[32px] italic font-light text-center">
        write your confession.
      </h2>

      <div class="w-full max-w-2xl mt-10">
        <div
          v-if="dailyPrompt"
          class="mb-4 p-2 px-5 w-fit bg-white/15 rounded-full backdrop-blur-sm flex items-baseline gap-3 border border-white/30 transition-all duration-300 shadow-[0_0_25px_rgba(179,209,194,0.25),inset_0_0_30px_rgba(179,209,194,0.14)]"
        >
          <p
            class="text-xs font-bold tracking-widest uppercase opacity-70 shrink-0"
          >
            today's topic:
          </p>
          <p class="text-lg italic font-light font-serif text-white/80">
            {{ dailyPrompt }}
          </p>
        </div>
        <div
          v-else
          class="mb-4 p-2 px-5 w-fit bg-white/15 rounded-full backdrop-blur-sm flex items-baseline gap-3 border border-white/30 transition-all duration-300 shadow-[0_0_25px_rgba(179,209,194,0.25),inset_0_0_30px_rgba(179,209,194,0.14)]"
        >
          <p class="text-lg italic font-light font-serif text-white/80">
            loading today's prompt...
          </p>
        </div>

        <!-- <input
          v-model="title"
          type="text"
          placeholder="title your confession..."
          class="w-full h-16 mb-4 rounded-2xl bg-white text-darkgreen1 text-xl px-6 outline-none font-semibold placeholder:font-normal"
        /> -->

        <div
          class="w-full h-90 flex flex-col rounded-2xl border border-white/10 bg-[radial-gradient(ellipse_at_top,rgba(179,209,194,0.12),rgba(255,255,255,0.03)_70%)] shadow-[inset_0_0_20px_rgba(179,209,194,0.06)] transition-all duration-300 focus-within:border-pastelgreen/50 focus-within:shadow-[0_0_25px_rgba(179,209,194,0.25),inset_0_0_30px_rgba(179,209,194,0.14)]"
        >
          <textarea
            v-model="confession"
            placeholder="what have you been carrying with you?"
            class="w-full flex-1 bg-transparent text-gray-200 italic text-xl font-serif p-6 resize-none outline-none"
          />

          <div
            class="mx-6 py-3 border-t border-white/10 flex justify-end text-xs text-white/40"
          >
            {{ confession.length }} / 500
          </div>
        </div>

        <div class="mt-6 flex items-center justify-between">
          <button
            @click="goHome"
            class="text-white/70 text-lg cursor-pointer transition duration-700 ease-out hover:text-white hover:-translate-y-1"
          >
            ← back home
          </button>

          <button
            @click="submitConfession"
            class="w-45 h-auto p-2 py-3 cursor-pointer bg-[#c0d1c9] text-black text-lg rounded-full disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-750 hover:drop-shadow-[0_0_20px_rgba(79,109,122,0.75)] hover:-translate-y-1"
            :disabled="!confession.trim() || isSubmitting"
          >
            {{ isSubmitting ? "posting..." : "post confession" }}
          </button>
        </div>

        <p v-if="errorMessage" class="mt-3 text-center text-red-100">
          {{ errorMessage }}
        </p>
        <p v-if="successMessage" class="mt-3 text-center text-white">
          {{ successMessage }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:4000";

const loaded = ref(false);
const confession = ref("");
const title = ref("");
const isSubmitting = ref(false);
const errorMessage = ref("");
const successMessage = ref("");

const dailyPrompt = ref("");

onMounted(() => {
  requestAnimationFrame(() => {
    loaded.value = true;
  });

  fetchDailyPrompt();
});

async function fetchDailyPrompt() {
  try {
    const response = await fetch(`${apiBaseUrl}/api/daily-topic`);
    if (!response.ok) {
      throw new Error("Failed to fetch daily topic");
    }

    const data = await response.json();
    dailyPrompt.value = data.prompt;
  } catch (error) {
    console.error("Error loading daily prompt:", error);
    dailyPrompt.value = "What is on your mind today?";
  }
}

async function submitConfession() {
  const content = confession.value.trim();
  const titleValue = title.value.trim();
  if (!content || !titleValue || isSubmitting.value) {
    return;
  }

  isSubmitting.value = true;
  errorMessage.value = "";
  successMessage.value = "";

  try {
    const response = await fetch(`${apiBaseUrl}/api/posts`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title: titleValue, content: content }),
    });

    if (!response.ok) {
      throw new Error("Request failed");
    }

    title.value = "";
    confession.value = "";
    successMessage.value = "Confession submitted.";
  } catch {
    errorMessage.value = "Could not submit. Check backend server and endpoint.";
  } finally {
    isSubmitting.value = false;
  }
}

function goHome() {
  router.push("/");
}
</script>
