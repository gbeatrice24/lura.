<template>
  <div class="relative w-full min-h-screen text-white overflow-x-clip">
    <header
      class="fixed top-0 inset-x-0 h-20 z-40 border-b transition-all duration-500"
      :class="
        isScrolled
          ? 'opacity-100 translate-y-0 border-[#c0d1c925] backdrop-blur-md'
          : 'opacity-100 md:opacity-0 md:-translate-y-full md:pointer-events-none border-none'
      "
    ></header>

    <div>
      <h1
        @click="scrollToTop"
        class="fixed left-6 z-50 md:text-8xl text-7xl font-bold leading-none origin-top-left will-change-transform transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
        :class="
          isScrolled
            ? 'top-5 translate-x-0 translate-y-0 scale-[0.48] md:scale-[0.375] cursor-pointer'
            : 'top-5 translate-x-0 translate-y-0 scale-[0.48] cursor-pointer md:top-22 md:translate-x-[calc(50vw-50%-1.5rem)] md:translate-y-[60px] md:scale-100 md:cursor-default'
        "
      >
        lura.
      </h1>

      <button
        @click="goToWritePage"
        class="group fixed top-4 left-28 z-50 items-center justify-center w-10 h-10 cursor-pointer transition-all duration-800"
        :class="
          isScrolled
            ? 'opacity-100 duration-500 ease-in-out md:delay-500'
            : 'opacity-0 duration-200 ease-out delay-0 pointer-events-none'
        "
      >
        <img
          src="../assets/FeatherWriteWhite.svg"
          class="w-8 h-auto transition-all opacity-65 duration-500 hover:opacity-100 group-hover:[filter:drop-shadow(0_0_6px_rgba(255,255,255,0.9))_drop-shadow(0_0_16px_rgba(255,255,255,0.9))]"
        />
      </button>
    </div>

    <div
      class="relative z-10 flex flex-col items-center pt-35 md:pt-[380px] space-y-15 opacity-0 transition-opacity duration-2000"
      :class="{ 'opacity-100': loaded }"
    >
      <h3
        class="md:text-[36px] px-9 text-4xl text-center italic font-light text-[#C1C1C1]"
      >
        leave some weight behind
      </h3>
      <p
        class="sm:block w-full max-w-[600px] text-center text-gray-400 md:text-lg text-sm leading-relaxed px-6"
      >
        say the small thing you've been carrying, minus names or profiles,
        without anyone knowing it's you. the cards feel what you feel.
      </p>
      <button
        @click="goToWritePage"
        style="--glow: #c0d1c9"
        :class="[
          'relative flex items-center justify-center gap-1.5 px-4 w-45 h-10 md:w-[230px] md:h-[50px] rounded-full cursor-pointer',
          'text-gray-200 text-sm md:text-[18px] font-semibold backdrop-blur-md',
          'border border-[color-mix(in_srgb,var(--glow)_28%,rgba(255,255,255,0.1))]',
          'bg-[radial-gradient(ellipse_at_top,color-mix(in_srgb,var(--glow)_35%,transparent),color-mix(in_srgb,var(--glow)_10%,rgba(255,255,255,0.04))_85%)]',
          'shadow-[inset_0_0_28px_color-mix(in_srgb,var(--glow)_18%,transparent)]',
          'transition-all duration-300 hover:scale-[1.02] hover:border-[color-mix(in_srgb,var(--glow)_55%,rgba(255,255,255,0.2))]',
          'hover:shadow-[0_0_30px_color-mix(in_srgb,var(--glow)_35%,transparent),inset_0_0_35px_color-mix(in_srgb,var(--glow)_25%,transparent)]',
        ]"
      >
        <img src="../assets/FeatherWriteWhite.svg" class="w-4 md:w-6 h-auto" />
        write a confession
      </button>

      <!-- colors section-->
      <section>
        <div
          class="flex flex-wrap justify-center items-center gap-x-5 gap-y-2 max-w-xs md:max-w-none text-sm text-gray-400"
        >
          <div class="flex items-center gap-2">
            <div
              class="w-[7px] aspect-square rounded-full bg-joy shadow-[0_0_5px_1px_var(--color-joy)]"
            ></div>
            joy
          </div>
          <div class="flex items-center gap-2">
            <div
              class="w-[7px] aspect-square rounded-full bg-anger shadow-[0_0_5px_1px_var(--color-anger)]"
            ></div>
            anger
          </div>
          <div class="flex items-center gap-2">
            <div
              class="w-[7px] aspect-square rounded-full bg-fear shadow-[0_0_5px_1px_var(--color-fear)]"
            ></div>
            fear
          </div>
          <div class="flex items-center gap-2">
            <div
              class="w-[7px] aspect-square rounded-full bg-sadness shadow-[0_0_5px_1px_var(--color-sadness)]"
            ></div>
            sadness
          </div>
          <div class="flex items-center gap-2">
            <div
              class="w-[7px] aspect-square rounded-full bg-surprise shadow-[0_0_5px_1px_var(--color-surprise)]"
            ></div>
            surprise
          </div>
          <div class="flex items-center gap-2">
            <div
              class="w-[7px] aspect-square rounded-full bg-disgust shadow-[0_0_5px_1px_var(--color-disgust)]"
            ></div>
            disgust
          </div>
          <div class="flex items-center gap-2">
            <div
              class="w-[7px] aspect-square rounded-full bg-excitement shadow-[0_0_5px_1px_var(--color-excitement)]"
            ></div>
            excitement
          </div>
          <!--  <div class="flex items-center gap-2">
            <div
              class="w-[7px] aspect-square rounded-full bg-neutral shadow-[0_0_5px_1px_var(--color-neutral)]"
            ></div>
            neutral
          </div> -->
        </div>
      </section>

      <div
        class="flex flex-col items-center justify-center mt-auto pb-30 space-y-7"
      >
        <h3 class="hidden md:block text-[20px] italic font-light">
          see todays confessions
        </h3>
        <button
          @click="goToOthers"
          class="cursor-pointer gentle-jump transition-all duration-500 hover:drop-shadow-[0_0_10px_rgba(79,109,122,0.75)]"
        >
          <img src="../assets/ArrowDown.svg" class="w-6 h-auto" />
        </button>
      </div>

      <!-- confessions scroll section -->
      <section
        id="others-confessions-section"
        ref="confessionsSection"
        class="relative min-h-screen transition-all duration-1000 ease-out"
      >
        <OtherConfessionsPage />
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";
import { useRouter } from "vue-router";
import OtherConfessionsPage from "./OtherConfessionsPage.vue";
import VueScrollTo from "vue-scrollto";

const router = useRouter();

const loaded = ref(false);
const isScrolled = ref(false);

function handleScroll() {
  const threshold = window.innerWidth < 768 ? 60 : 160;
  isScrolled.value = window.scrollY > threshold;
}

onMounted(() => {
  requestAnimationFrame(() => {
    loaded.value = true;
  });

  handleScroll();
  window.addEventListener("scroll", handleScroll, { passive: true });
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function goToOthers() {
  VueScrollTo.scrollTo("#others-confessions-section", 1100, {
    easing: [0.22, 1, 0.36, 1],
    offset: -100,
    cancelable: true,
  });
}

function goToWritePage() {
  router.push("/write");
}
</script>
