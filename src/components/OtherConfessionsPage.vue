<template>
  <Teleport to="body">
    <div class="fixed top-5 right-4 md:top-6 md:right-6 z-50 flex items-center">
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
  </Teleport>
  <div
    ref="confessionsPageTop"
    class="min-h-screen w-full flex flex-col items-center text-white scroll-mt-30"
  >
    <div
      class="w-full max-w-5xl mx-auto px-6 pb-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:min-h-9"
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

const MOCK_POSTS = [
  {
    id: "mock-1",
    title: "3am thoughts",
    content:
      "I still keep the voicemail you left two years ago just so I don't forget what your laugh sounds like.",
    primaryEmotion: "sadness",
    clusterId: 0,
    createdAt: new Date().toISOString(),
  },
  {
    id: "mock-2",
    title: "Small win",
    content:
      "I finally set a boundary with my family today and didn't apologize for it. My hands were shaking the whole time, but I feel ten pounds lighter.",
    primaryEmotion: "joy",
    clusterId: 1,
    createdAt: new Date().toISOString(),
  },
  {
    id: "mock-3",
    title: "Imposter",
    content:
      "Everyone thinks I have my life together because I'm quiet, but I'm mostly just terrified of making the wrong move.",
    primaryEmotion: "fear",
    clusterId: 2,
    createdAt: new Date().toISOString(),
  },
  {
    id: "mock-4",
    title: "Starting over",
    content:
      "Booked a one-way ticket to a city where I know zero people. First time in years I actually can't wait for Monday.",
    primaryEmotion: "excitement",
    clusterId: 1,
    createdAt: new Date().toISOString(),
  },
  {
    id: "mock-5",
    title: "Unspoken",
    content:
      "I forgave you so I could move on, not because what you did was okay.",
    primaryEmotion: "anger",
    clusterId: 0,
    createdAt: new Date().toISOString(),
  },
  {
    id: "mock-6",
    title: "Deleted draft",
    content:
      "I typed out a whole birthday message for you, read it back three times, and locked my phone instead.",
    primaryEmotion: "sadness",
    clusterId: 0,
    createdAt: new Date().toISOString(),
  },
  {
    id: "mock-7",
    title: "Fake smile",
    content:
      "Sat through a whole meeting nodding politely while someone took credit for the project I stayed up two nights finishing.",
    primaryEmotion: "anger",
    clusterId: 2,
    createdAt: new Date().toISOString(),
  },
  {
    id: "mock-8",
    title: "Quiet morning",
    content:
      "Made coffee, sat by the open window, and didn't check my phone for an entire hour. Forgot how peaceful that feels.",
    primaryEmotion: "joy",
    clusterId: 1,
    createdAt: new Date().toISOString(),
  },
  {
    id: "mock-9",
    title: "Playing it safe",
    content:
      "I keep putting off applying for the role I actually want because failing feels scarier than staying stuck.",
    primaryEmotion: "fear",
    clusterId: 2,
    createdAt: new Date().toISOString(),
  },
  {
    id: "mock-10",
    title: "Plot twist",
    content:
      "Sent an application way out of my league on a whim. Just got the interview invite and my heart hasn't slowed down since.",
    primaryEmotion: "excitement",
    clusterId: 1,
    createdAt: new Date().toISOString(),
  },
];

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
});
</script>
