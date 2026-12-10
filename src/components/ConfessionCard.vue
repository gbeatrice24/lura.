<template>
  <div
    :style="{ '--glow': `var(--color-${post.primaryEmotion || 'neutral'})` }"
    :class="[
      'relative w-full rounded-[28px] p-6 flex flex-col cursor-pointer hover:z-10',
      'text-gray-200 border border-[color-mix(in_srgb,var(--glow)_28%,rgba(255,255,255,0.1))]',
      'bg-[radial-gradient(ellipse_at_top,color-mix(in_srgb,var(--glow)_35%,transparent),color-mix(in_srgb,var(--glow)_10%,rgba(255,255,255,0.04))_85%)]',
      'shadow-[inset_0_0_28px_color-mix(in_srgb,var(--glow)_18%,transparent)]',
      'transition-all duration-300 hover:scale-[1.02] hover:border-[color-mix(in_srgb,var(--glow)_55%,rgba(255,255,255,0.2))]',
      'hover:shadow-[0_0_30px_color-mix(in_srgb,var(--glow)_35%,transparent),inset_0_0_35px_color-mix(in_srgb,var(--glow)_25%,transparent)]',
    ]"
  >
    <h2
      class="text-base md:text-lg lg:text-xl font-medium text-white leading-snug flex-1"
    >
      {{ post.title }}
    </h2>

    <p
      class="text-left text-sm md:text-base lg:text-lg font-serif text-gray-200/90 leading-relaxed flex-1 flex pb-5 pt-4"
    >
      {{ post.content }}
    </p>

    <div
      class="mt-3 pt-3 border-t border-white/10 flex items-center justify-between gap-2"
    >
      <p v-if="post.createdAt" class="text-center text-xs text-white/40">
        {{ formatDate(post.createdAt) }}
      </p>

      <button
        class="bg-white shadow-[0_0_15px_rgba(255,255,255,0.6)] text-green-950 rounded-2xl w-14 text-[11px] font-semibold p-0.75 cursor-pointer"
        @click.stop="handleEcho"
      >
        echo
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Emotion {
  label: string;
  score: number;
}

interface Post {
  title: string;
  _id?: string;
  id?: string | number;
  content: string;
  embedding: number[];
  emotions?: Emotion[];
  primaryEmotion?: string;
  clusterId?: number | null;
  createdAt?: string | Date;
}
/* 
const emotionGradients: Record<string, string> = {
  joy: "to-joy/30",
  sadness: "to-sadness/30",
  anger: "to-anger/30",
  fear: "to-fear/30",
  excitement: "to-excitement/30",
  disgust: "to-disgust/30",
  surprise: "to-surprise/30",
  neutral: "to-neutral/30",
};

const gradientDirections = [
  "bg-gradient-to-t",
  "bg-gradient-to-tr",
  "bg-gradient-to-r",
  "bg-gradient-to-br",
  "bg-gradient-to-b",
  "bg-gradient-to-bl",
  "bg-gradient-to-l",
  "bg-gradient-to-tl",
];

const randomDirection =
  gradientDirections[Math.floor(Math.random() * gradientDirections.length)];

const getGradientClass = (emotion?: string) => {
  if (!emotion) return "to-neutral";
  return emotionGradients[emotion.toLowerCase()] || "to-neutral";
};
 */
const props = defineProps<{
  post: Post;
}>();

function formatDate(date: string | Date): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

const handleEcho = async () => {
  const token = localStorage.getItem("lura_token");

  if (!token) {
    alert("You have to log in to send an echo!");
    return;
  }

  console.log("token from frontend:", `Bearer ${token}`);

  try {
    const response = await fetch(
      `http://localhost:3000/api/posts/${props.post._id}/echo`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      },
    );

    if (response.ok) {
      // ide vmit
      alert("echo successfull <3");
    } else {
      const data = await response.json();
      alert(data.message);
    }
  } catch (error) {
    console.error("Echo error:", error);
  }
};
</script>
