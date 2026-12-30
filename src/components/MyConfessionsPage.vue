<template>
  <div
    class="min-h-screen w-full flex flex-col items-center text-white px-6 pb-16"
  >
    <div class="w-full max-w-5xl mx-auto pt-24">
      <div class="flex items-start justify-between gap-4 mb-2">
        <div>
          <h1 class="text-2xl md:text-3xl font-bold tracking-tight">
            your confessions
          </h1>
          <p class="text-xs md:text-sm text-white/50 mt-1">
            {{ myPosts.length }} confessions | {{ totalEchoes }} echoes |
            private archive, only visible to you
          </p>
        </div>

        <button
          type="button"
          @click="goToHome"
          class="text-xs md:text-sm text-white/70 hover:text-white transition cursor-pointer shrink-0 pt-1"
        >
          home
        </button>
      </div>

      <p v-if="isLoading" class="text-white/60 text-sm py-12 animate-pulse">
        loading your confessions...
      </p>

      <div
        v-else-if="myPosts.length === 0"
        class="mt-10 rounded-2xl border border-white/10 bg-white/5 p-10 text-center"
      >
        <p class="text-white/70 text-sm mb-4">
          you haven't whispered anything yet.
        </p>
      </div>

      <div
        v-else
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl mx-auto px-6 pt-4 pb-4 items-start"
      >
        <ConfessionCard
          v-for="post in myPosts"
          :key="post._id || post.id"
          :post="post"
          class="opacity-100!"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import { MOCK_POSTS } from "../data/mockPosts.ts";
import ConfessionCard from "./ConfessionCard.vue";

const router = useRouter();
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

const myPosts = ref<any[]>([]);
const isLoading = ref(true);
const currentUsername = ref("");

const totalEchoes = computed(() =>
  myPosts.value.reduce((sum, post) => sum + (post.echoCount ?? 0), 0),
);

async function fetchMyPosts(token: string) {
  isLoading.value = true;
  try {
    const response = await fetch(`${apiBaseUrl}/api/posts/mine`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    if (!response.ok) throw new Error("Failed to fetch user posts");

    myPosts.value = await response.json();
  } catch (error) {
    console.error("Error loading your confessions:", error);
    myPosts.value = MOCK_POSTS;
  } finally {
    isLoading.value = false;
  }
}

function goToHome() {
  router.push("/");
}

onMounted(() => {
  const token = localStorage.getItem("lura_token");
  const username = localStorage.getItem("lura_username");

  if (!token) {
    router.replace("/auth");
    return;
  }

  currentUsername.value = username ?? "";
  fetchMyPosts(token);
});
</script>
