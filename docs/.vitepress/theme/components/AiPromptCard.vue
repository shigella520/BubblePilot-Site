<script setup lang="ts">
import { useLocale } from "../composables/useLocale";
import { computed, onBeforeUnmount, ref } from "vue";
import { Bot, Check, ChevronDown, ChevronUp, Copy } from "lucide-vue-next";
import { agentPrompts, type AgentPromptPreset } from "../data/agentPrompts";
import { englishPrompts } from "../data/agentPrompts.en";

const { en, t } = useLocale();

const props = withDefaults(
  defineProps<{
    id: AgentPromptPreset["id"];
    defaultOpen?: boolean;
  }>(),
  {
    defaultOpen: false,
  },
);

const preset = computed(() => (en.value ? englishPrompts : agentPrompts)[props.id]);
const copied = ref(false);
const manualCopy = ref(false);
let reset: ReturnType<typeof setTimeout>;
onBeforeUnmount(() => clearTimeout(reset));
const expanded = ref(props.defaultOpen);

async function copyPrompt() {
  clearTimeout(reset);
  manualCopy.value = false;
  try {
    await navigator.clipboard.writeText(preset.value.prompt.trim());
    copied.value = true;
    reset = setTimeout(() => {
      copied.value = false;
    }, 2000);
  } catch {
    copied.value = false;
    manualCopy.value = true;
    expanded.value = true;
  }
}
</script>

<template>
  <div
    class="my-6 overflow-hidden rounded-2xl border border-sky-500/25 bg-gradient-to-br from-sky-500/[0.06] via-white to-emerald-500/[0.04] shadow-xs dark:border-sky-400/25 dark:from-sky-500/[0.09] dark:via-[#0b1122] dark:to-emerald-500/[0.05]"
  >
    <div class="flex flex-col items-start gap-3 p-4 sm:p-5">
      <div class="min-w-0 flex-1">
        <div class="flex flex-wrap items-center gap-2">
          <span
            class="inline-flex items-center gap-1.5 rounded-full bg-[#0071e3] px-2.5 py-0.5 text-[11px] font-semibold text-white"
          >
            <Bot class="h-3.5 w-3.5" />
            <span>{{ preset.badge }}</span>
          </span>
          <span class="text-sm font-bold text-slate-900 dark:text-white">
            {{ preset.title }}
          </span>
        </div>
        <p class="!my-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
          {{ preset.description }}
        </p>
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <button
          type="button"
          class="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#0071e3] px-3.5 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-sky-600"
          @click="copyPrompt"
        >
          <Check v-if="copied" class="h-3.5 w-3.5" />
          <Copy v-else class="h-3.5 w-3.5" />
          <span aria-live="polite">{{ copied ? t("已复制", "Copied") : t("复制提示词", "Copy prompt") }}</span>
        </button>
        <button
          type="button"
          class="inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-300/80 bg-white/80 px-3 py-2.5 text-xs font-medium text-slate-700 transition hover:border-sky-400 dark:border-white/15 dark:bg-white/[0.05] dark:text-slate-200"
          :aria-expanded="expanded"
          @click="expanded = !expanded"
        >
          <span>{{ expanded ? t("收起", "Collapse") : t("查看全文", "Read more") }}</span>
          <ChevronUp v-if="expanded" class="h-3.5 w-3.5" />
          <ChevronDown v-else class="h-3.5 w-3.5" />
        </button>
      </div>
    </div>

    <div
      v-if="expanded"
      class="border-t border-slate-200/80 bg-slate-950/[0.03] px-4 py-3.5 sm:px-5 dark:border-white/10 dark:bg-black/35"
    >
      <p v-if="manualCopy" role="status">{{ t("无法访问剪贴板，请选中下方提示词手动复制。", "Clipboard access failed. Select the text below to copy it manually.") }}</p>
      <pre
        class="!m-0 max-h-[340px] overflow-auto font-mono text-[12px] leading-relaxed whitespace-pre-wrap break-all text-slate-800 dark:text-slate-200"
      >{{ preset.prompt.trim() }}</pre>
    </div>
  </div>
</template>
