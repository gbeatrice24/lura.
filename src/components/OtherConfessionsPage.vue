<template>
  <Teleport to="body">
    <div
      class="fixed top-5 right-4 md:top-6 md:right-6 z-50 flex items-center gap-2 md:gap-4 max-w-[calc(100vw-2rem)]"
    >
      <div
        class="fixed bottom-6 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none sm:static sm:px-0 sm:block"
      >
        <Transition
          enter-active-class="transition duration-200 ease-out"
          enter-from-class="opacity-0 translate-y-2 sm:-translate-y-2"
          enter-to-class="opacity-100 translate-y-0"
          leave-active-class="transition duration-150 ease-in"
          leave-from-class="opacity-100 translate-y-0"
          leave-to-class="opacity-0 translate-y-2 sm:-translate-y-2"
        >
          <div
            v-if="isFilterInHeader"
            class="pointer-events-auto flex items-center gap-2.5 sm:gap-3 bg-black/50 sm:bg-white/10 backdrop-blur-md border border-white/15 px-4 py-2.5 sm:px-3 sm:py-2 rounded-full text-xs md:text-sm max-w-full shadow-lg sm:shadow-none"
          >
            <div
              class="flex items-center gap-1 text-white/50 shrink-0 whitespace-nowrap"
            >
              <button
                type="button"
                @click="filterMode = 'theme'"
                class="cursor-pointer transition-colors duration-200"
                :class="
                  filterMode === 'theme'
                    ? 'text-white'
                    : 'text-white/50 hover:text-white/80'
                "
              >
                theme
              </button>
              <span>/</span>
              <button
                type="button"
                @click="filterMode = 'emotion'"
                class="cursor-pointer transition-colors duration-200"
                :class="
                  filterMode === 'emotion'
                    ? 'text-white'
                    : 'text-white/50 hover:text-white/80'
                "
              >
                emotion
              </button>
            </div>

            <template v-if="hasActiveFilter">
              <span class="h-3.5 w-px bg-white/20 shrink-0"></span>

              <div class="flex items-center gap-1.5 text-gray-300 min-w-0">
                <div
                  :style="{
                    '--glow': selectedEmotion
                      ? `var(--color-${selectedEmotion})`
                      : '#c0d1c9',
                  }"
                  class="w-[7px] aspect-square rounded-full shrink-0 bg-[var(--glow)] shadow-[0_0_5px_1px_var(--glow)]"
                ></div>
                <span v-if="selectedEmotion" class="hidden sm:inline">
                  {{ selectedEmotion }}
                </span>
                <span v-else class="max-w-[75px] sm:max-w-[140px] truncate">
                  {{ selectedThemeTitle }}
                </span>
              </div>

              <button
                type="button"
                @click="clearFilter()"
                aria-label="Clear filter"
                class="shrink-0 flex items-center text-white/80 hover:text-white font-semibold leading-none text-base cursor-pointer transition"
              >
                &times;
              </button>
            </template>
          </div>
        </Transition>
      </div>

      <div class="flex items-center shrink-0">
        <div v-if="isLoggedIn" class="flex items-center gap-2 md:gap-4">
          <span class="hidden md:inlnie text-white/80 font-medium text-sm">
            Hello,
          </span>
          <span class="font-bold text-white">
            {{ currentUsername }}
          </span>

          <button
            @click="logout"
            class="text-xs md:text-sm cursor-pointer bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 rounded-full backdrop-blur-md transition"
          >
            Logout
          </button>
        </div>

        <button
          v-else
          @click="goToAuth"
          class="text-xs md:text-sm md:bg-white text-darkgreen font-semibold px-5 py-2.5 rounded-full hover:bg-gray-100 hover:shadow-[0_0_15px_rgba(255,255,255,0.6)] transition duration-600 cursor-pointer"
        >
          <img src="../assets/ProfileIcon.svg" class="w-5 h-5 md:hidden" />
          <span class="hidden md:inline">Signup</span>
        </button>
      </div>
    </div>
  </Teleport>
  <div
    ref="confessionsPageTop"
    class="min-h-screen w-full flex flex-col items-center text-white scroll-mt-30"
  >
    <div
      ref="filterBar"
      class="w-full max-w-5xl mx-auto px-6 pb-2 flex items-center justify-between gap-3 min-h-9 transition-opacity duration-150"
      :class="
        isFilterInHeader ? 'opacity-0 pointer-events-none' : 'opacity-100'
      "
    >
      <section class="text-left">
        <h3 class="text-xs md:text-sm text-white/50">
          <span class="hidden sm:inline"
            >hint: press a card to view other posts with the same
          </span>
          <span class="sm:hidden">press card for: </span>

          <button
            @click="filterMode = 'theme'"
            class="cursor-pointer transition-colors duration-200"
            :class="
              filterMode === 'theme'
                ? 'text-white'
                : 'text-white/50 hover:text-white/80'
            "
          >
            theme
          </button>
          /
          <button
            @click="filterMode = 'emotion'"
            class="cursor-pointer transition-colors duration-200"
            :class="
              filterMode === 'emotion'
                ? 'text-white'
                : 'text-white/50 hover:text-white/80'
            "
          >
            emotion
          </button>
        </h3>
      </section>

      <!-- active filter -->
      <div v-if="hasActiveFilter" class="flex items-center gap-2">
        <div class="flex items-center gap-2 text-sm text-gray-400">
          <div
            :style="{
              '--glow': selectedEmotion
                ? `var(--color-${selectedEmotion})`
                : '#c0d1c9',
            }"
            class="w-[7px] aspect-square rounded-full bg-[var(--glow)] shadow-[0_0_5px_1px_var(--glow)]"
          ></div>
          <span v-if="selectedEmotion">
            {{ selectedEmotion }}
          </span>
          <span v-else class="max-w-[160px] truncate">
            {{ selectedThemeTitle }}
          </span>
        </div>

        <button
          type="button"
          @click="clearFilter()"
          class="text-sm text-white/80 font-semibold px-1 py-1 rounded-full hover:text-white transition cursor-pointer"
        >
          <span class="hidden sm:inline">cancel</span>
          <span class="sm:hidden">&times;</span>
        </button>
      </div>

      <p v-if="errorMessage" class="text-red-100">{{ errorMessage }}</p>
    </div>
    <div
      class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl mx-auto px-6 pt-4 pb-4 items-start"
    >
      <div
        v-for="(col, colIndex) in masonryColumns"
        :key="colIndex"
        class="flex flex-col gap-6"
      >
        <ConfessionCard
          v-for="post in col"
          :key="post._id || post.id"
          :data-post-id="getPostId(post)"
          :post="post"
          @click="handleClick(post)"
        />
      </div>
    </div>

    <div
      ref="loadMoreTrigger"
      class="w-full h-20 flex justify-center items-center pb-12"
    >
      <span v-if="isLoading" class="text-white opacity-70 animate-pulse"
        >loading more whispers...</span
      >
      <span v-else-if="!hasMore" class="text-white opacity-50"
        >you've reached the end.</span
      >
      <span v-else class="text-white opacity-50"> scroll down for more </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from "vue";
import ConfessionCard from "./ConfessionCard.vue";
import { useRouter } from "vue-router";
import { MOCK_POSTS } from "../data/mockPosts.ts";

const router = useRouter();

const loaded = ref(false);
const errorMessage = ref("");
const posts = ref<any[]>([]);
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

const page = ref(1);
const isLoading = ref(false);
const hasMore = ref(true);
const selectedEmotion = ref<string | null>(null); // current filter tracker
const filterMode = ref<"theme" | "emotion">("emotion");
const selectedClusterId = ref<number | null>(null);
const selectedThemeTitle = ref<string | null>(null);

const hasActiveFilter = computed(
  () => selectedEmotion.value !== null || selectedClusterId.value !== null,
);

watch(filterMode, () => {
  errorMessage.value = "";
  if (hasActiveFilter.value) {
    clearFilter(false);
  }
});

const columnCount = ref(5);

const loadMoreTrigger = ref<HTMLElement | null>(null);
let observer: IntersectionObserver | null = null;
const FETCH_LIMIT = 10;

const filterBar = ref<HTMLElement | null>(null);
const isFilterInHeader = ref(false);
let filterBarObserver: IntersectionObserver | null = null;

const isLoggedIn = ref(false);
const currentUsername = ref("");

async function getPosts() {
  if (isLoading.value || !hasMore.value) return;

  isLoading.value = true;

  try {
    const params = new URLSearchParams({
      page: String(page.value),
      limit: String(FETCH_LIMIT),
    });

    if (selectedEmotion.value) {
      params.set("emotion", selectedEmotion.value);
    } else if (selectedClusterId.value !== null) {
      params.set("clusterId", String(selectedClusterId.value));
    }

    const response = await fetch(
      `${apiBaseUrl}/api/posts?${params.toString()}`,
    );
    if (!response.ok) throw new Error("Failed to fetch");

    const newPosts = await response.json();
    if (newPosts.length < FETCH_LIMIT) {
      hasMore.value = false;
    }

    posts.value.push(...newPosts);
    page.value++;
  } catch (error) {
    console.error("Error loading posts:", error);

    if (selectedEmotion.value) {
      posts.value = MOCK_POSTS.filter(
        (post) => post.primaryEmotion === selectedEmotion.value,
      );
    } else if (selectedClusterId.value !== null) {
      posts.value = MOCK_POSTS.filter(
        (post) => post.clusterId === selectedClusterId.value,
      );
    } else {
      posts.value = MOCK_POSTS;
    }

    hasMore.value = false;
  } finally {
    isLoading.value = false;
  }
}

const confessionsPageTop = ref<HTMLElement | null>(null);

async function scrollToConfessionsTop() {
  await nextTick();
  confessionsPageTop.value?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
}

async function resetAndFetch() {
  posts.value = [];
  page.value = 1;
  hasMore.value = true;
  errorMessage.value = "";
  await getPosts();
  await scrollToConfessionsTop();
}

const lastClickedPostId = ref<string | null>(null);
const unfilteredPosts = ref<{
  posts: any[];
  page: number;
  hasMore: boolean;
} | null>(null);

function getPostId(post: any): string {
  return String(post._id ?? post.id ?? "");
}

function saveUnfilteredPosts(post: any) {
  if (hasActiveFilter.value) return;

  unfilteredPosts.value = {
    posts: [...posts.value],
    page: page.value,
    hasMore: hasMore.value,
  };
  lastClickedPostId.value = post ? getPostId(post) : null;
}

function handleClick(post: any) {
  if (filterMode.value === "emotion") {
    filterByEmotion(post.primaryEmotion, post);
  } else {
    filterByTheme(post);
  }
}

function filterByEmotion(emotion: string, post: any) {
  if (!emotion) return;
  if (selectedEmotion.value === emotion) {
    errorMessage.value = "";
    return;
  }

  saveUnfilteredPosts(post);
  selectedClusterId.value = null;
  selectedThemeTitle.value = null;
  selectedEmotion.value = emotion;
  resetAndFetch();
}

function filterByTheme(post: any) {
  const clusterId = post.clusterId;
  if (clusterId === null || clusterId === undefined) {
    selectedEmotion.value = null;
    selectedClusterId.value = null;
    selectedThemeTitle.value = null;
    errorMessage.value = "the post hasn't got a theme yet.";
    return;
  }
  if (selectedClusterId.value === clusterId) {
    errorMessage.value = "";
    return;
  }

  saveUnfilteredPosts(post);
  selectedEmotion.value = null;
  selectedClusterId.value = clusterId;
  selectedThemeTitle.value = post.title;
  resetAndFetch();
}

async function clearFilter(scrollToCard = true) {
  selectedEmotion.value = null;
  selectedClusterId.value = null;
  selectedThemeTitle.value = null;
  errorMessage.value = "";

  if (unfilteredPosts.value) {
    posts.value = unfilteredPosts.value.posts;
    page.value = unfilteredPosts.value.page;
    hasMore.value = unfilteredPosts.value.hasMore;
    unfilteredPosts.value = null;

    const targetId = lastClickedPostId.value;
    lastClickedPostId.value = null;

    if (scrollToCard && targetId) {
      await nextTick();
      const card = confessionsPageTop.value?.querySelector(
        `[data-post-id="${CSS.escape(targetId)}"]`,
      );
      card?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
    return;
  }

  lastClickedPostId.value = null;
  resetAndFetch();
}

function updateColumnCount() {
  const w = window.innerWidth;
  if (w < 64) {
    columnCount.value = 1;
  } else if (w < 1024) {
    columnCount.value = 2;
  } else {
    columnCount.value = 3;
  }
}

const masonryColumns = computed(() => {
  const cols: any[][] = Array.from({ length: columnCount.value }, () => []);
  posts.value.forEach((post, index) => {
    cols[index % columnCount.value]?.push(post);
  });
  return cols;
});

onMounted(() => {
  updateColumnCount();
  window.addEventListener("resize", updateColumnCount);
  requestAnimationFrame(() => {
    loaded.value = true;
  });

  getPosts();

  observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        getPosts();
      }
    },
    {
      rootMargin: "100px",
    },
  );

  if (loadMoreTrigger.value) {
    observer.observe(loadMoreTrigger.value);
  }

  const token = localStorage.getItem("lura_token");
  const username = localStorage.getItem("lura_username");

  if (token && username) {
    isLoggedIn.value = true;
    currentUsername.value = username;
  }

  filterBarObserver = new IntersectionObserver(
    (entries) => {
      const entry = entries[0];
      if (!entry) return;
      const rootTop = entry.rootBounds?.top ?? 0;
      isFilterInHeader.value =
        !entry.isIntersecting && entry.boundingClientRect.top < rootTop;
    },
    {
      rootMargin: "-72px 0px 0px 0px",
      threshold: 0,
    },
  );

  if (filterBar.value) {
    filterBarObserver.observe(filterBar.value);
  }
});

const goToAuth = () => {
  router.push("/auth");
};

const logout = () => {
  localStorage.removeItem("lura_token");
  localStorage.removeItem("lura_username");
  isLoggedIn.value = false;
  currentUsername.value = "";
};

onUnmounted(() => {
  window.removeEventListener("resize", updateColumnCount);
  if (observer && loadMoreTrigger.value) {
    observer.unobserve(loadMoreTrigger.value);
  }

  filterBarObserver?.disconnect();
});
</script>
