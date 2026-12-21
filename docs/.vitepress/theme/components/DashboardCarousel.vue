<script setup lang="ts">
import { useLocale } from "../composables/useLocale";
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import { withBase } from "vitepress";
import {
  Activity,
  Brain,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Film,
  Home,
  Lock,
  ShieldCheck,
} from "lucide-vue-next";

const { t } = useLocale();

interface SlideMeta {
  id: string;
  tab: string;
  url: string;
  badge: string;
  title: string;
  subtitle: string;
  bullets: string[];
}

const slides = computed<SlideMeta[]>(() => [
  {
    id: "overview",
    tab: t("总览", "Overview"),
    url: "bubblepilot.local / dashboard",
    badge: t("运行示例 · 01 / 04", "System health · 01 / 04"),
    title: t("查看消息、模型与插件状态", "See what’s running"),
    subtitle:
      t("对照七天的缓存命中率，检查模型响应和家庭服务的连接情况。", "Review a week of cache hits, response times and connections to your home services."),
    bullets: [
      t("92.4% 前缀缓存命中率曲线", "Cache hit rate over time"),
      t("家庭群 / 好友群活跃分布", "Activity by chat"),
      t("7 个内网 MCP 适配器实时探活", "Local MCP health checks"),
      t("主备模型异常 <1s 自动降级", "Model failover"),
    ],
  },
  {
    id: "workflow",
    tab: t("工作流", "Flows"),
    url: "bubblepilot.local / workflows / family-bot",
    badge: t("节点编排 · 02 / 04", "Workflows · 02 / 04"),
    title: t("追踪工作流的每一步", "Trace a reply step by step"),
    subtitle:
      t("从消息去重、语音转写到工具调用，逐个节点检查耗时和结果。", "Follow a message from deduplication to transcription, tool calls and delivery."),
    bullets: [
      t("统一消息信封幂等防重发", "Duplicate detection"),
      t("支持语音转写与原生多模态识图", "Voice and image processing"),
      t("后台异步重试不卡前端超时", "Retries in the background"),
      t("节点耗时与 Token 精细诊断", "Time and tokens per node"),
    ],
  },
  {
    id: "memory",
    tab: t("记忆", "Memory"),
    url: "bubblepilot.local / automation / role-memory",
    badge: t("透明可控 · 03 / 04", "Memory · 03 / 04"),
    title: t("管理每个群的独立记忆", "Review what each chat remembers"),
    subtitle:
      t("查看偏好和待办，锁定重要约定。需要时可以回到之前的版本。", "Check preferences, lock plans and restore earlier versions."),
    bullets: [
      t("单聊与全局认知双层隔离", "Separate chat and bot memory"),
      t("玩梗起哄与跨群泄露自动拦截", "Filters for jokes and private details"),
      t("85% 软目标 + 2 轮无日志纯压缩", "Two compression passes"),
      t("不可变版本历史与证据消息溯源", "History with source messages"),
    ],
  },
  {
    id: "permissions",
    tab: t("权限", "Access"),
    url: "bubblepilot.local / plugins / authorizations",
    badge: t("授权策略 · 04 / 04", "Permissions · 04 / 04"),
    title: t("按聊天分配插件权限", "Choose tools for each chat"),
    subtitle:
      t("允许家人在群里查片和订阅，把删除影片的权限留给管理员私聊。", "Let your family request movies and keep deletion in a private admin chat."),
    bullets: [
      t("三色风险分层批量授权", "Three risk levels"),
      t("默认规则继承 + 单聊特例覆盖", "Per-chat overrides"),
      t("Schema 过滤未授权工具", "Filtered tool lists"),
      t("撤销授权后拦截并记录", "Revocation checks and logs"),
    ],
  },
]);

const activeIndex = ref(0);
const trackRef = ref<HTMLElement | null>(null);
const frameRef = ref<HTMLElement | null>(null);
const scrollTilt = ref(0);
const scrollScale = ref(1);

const currentSlide = computed(() => slides.value[activeIndex.value] ?? slides.value[0]!);

function scrollToSlide(idx: number) {
  const clamped = (idx + slides.value.length) % slides.value.length;
  activeIndex.value = clamped;
  const el = trackRef.value;
  if (el) {
    el.scrollTo({
      left: clamped * el.clientWidth,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }
}

let trackRaf = 0;
function handleTrackScroll() {
  if (trackRaf) return;
  trackRaf = requestAnimationFrame(() => {
    trackRaf = 0;
    const el = trackRef.value;
    if (!el || el.clientWidth === 0) return;
    const idx = Math.round(el.scrollLeft / el.clientWidth);
    if (idx >= 0 && idx < slides.value.length && idx !== activeIndex.value) {
      activeIndex.value = idx;
    }
  });
}

let pageRaf = 0;
function updateScrollPerspective() {
  if (pageRaf) return;
  pageRaf = requestAnimationFrame(() => {
    pageRaf = 0;
    const el = frameRef.value;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      scrollTilt.value = 0;
      scrollScale.value = 1;
      return;
    }
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight || 900;
    // As frame enters from bottom (rect.top = vh) to upper-middle (rect.top = vh * 0.25),
    // smoothly straighten from 5deg tilt & 0.965 scale -> 0deg & 1.0 scale.
    const progress = Math.min(
      1,
      Math.max(0, (vh * 0.92 - rect.top) / (vh * 0.65)),
    );
    scrollTilt.value = Number(((1 - progress) * 5).toFixed(2));
    scrollScale.value = Number((0.965 + progress * 0.035).toFixed(4));
  });
}

onMounted(() => {
  updateScrollPerspective();
  window.addEventListener("scroll", updateScrollPerspective, { passive: true });
  window.addEventListener("resize", updateScrollPerspective, { passive: true });
});

onBeforeUnmount(() => {
  window.removeEventListener("scroll", updateScrollPerspective);
  window.removeEventListener("resize", updateScrollPerspective);
  if (trackRaf) cancelAnimationFrame(trackRaf);
  if (pageRaf) cancelAnimationFrame(pageRaf);
});
</script>

<template>
  <div class="dashboard mx-auto max-w-5xl">
    <!-- Single-row Apple Segmented Pill Navigation (no jagged multi-row wrap on iPhone) -->
    <div class="dashboard-tabs mb-5 flex items-center justify-center gap-2">
      <button
        v-for="(slide, idx) in slides"
        :key="slide.id"
        type="button"
        class="bp-tab-pill"
        :aria-pressed="idx === activeIndex"
        :class="{ 'is-active': idx === activeIndex }"
        @click="scrollToSlide(idx)"
      >
        <span>{{ slide.tab }}</span>
      </button>
    </div>

    <!-- Scroll-Driven Perspective macOS Window (Dual Light & Dark Theme!) -->
    <div
      ref="frameRef"
      class="relative overflow-hidden rounded-[28px] border border-slate-200/90 bg-white text-slate-900 shadow-[0_32px_84px_-24px_rgba(15,23,42,0.16)] transition-transform duration-150 ease-out will-change-transform dark:border-white/12 dark:bg-[#080d1c] dark:text-slate-100 dark:shadow-[0_32px_90px_-24px_rgba(0,0,0,0.85)]"
      :style="{
        transform: `perspective(1200px) rotateX(${scrollTilt}deg) scale(${scrollScale})`,
      }"
    >
      <!-- Top Specular Edge -->
      <div
        class="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-500/40 to-transparent"
      />

      <!-- macOS Window Chrome -->
      <div
        class="flex items-center justify-between border-b border-slate-200/80 bg-[#f6f7fb]/95 px-4 py-3 sm:px-5 dark:border-white/10 dark:bg-[#0b1124]/95"
      >
        <div class="flex items-center gap-2">
          <span class="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span class="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span class="h-3 w-3 rounded-full bg-[#28c840]" />
        </div>

        <div
          class="hidden items-center gap-2 rounded-lg border border-slate-200/90 bg-white px-3.5 py-1 font-mono text-xs text-slate-600 shadow-2xs sm:flex dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
        >
          <Lock class="h-3 w-3 text-emerald-500 dark:text-emerald-400" />
          <span>{{ currentSlide.url }}</span>
        </div>

        <div class="flex items-center gap-1.5">
          <span class="mr-1 text-xs text-slate-500 dark:text-slate-400">
            {{ t("示例数据", "Sample data") }}
          </span>
          <button
            type="button"
            class="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:border-sky-400 hover:text-slate-900 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
            :aria-label="t('上一页', 'Previous slide')"
            @click="scrollToSlide(activeIndex - 1)"
          >
            <ChevronLeft class="h-4 w-4" />
          </button>
          <button
            type="button"
            class="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:border-sky-400 hover:text-slate-900 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
            :aria-label="t('下一页', 'Next slide')"
            @click="scrollToSlide(activeIndex + 1)"
          >
            <ChevronRight class="h-4 w-4" />
          </button>
        </div>
      </div>

      <!-- Fixed-Height App Shell (ZERO height jump between slides!) -->
      <div class="grid md:grid-cols-12">
        <!-- Left Sidebar (Desktop) -->
        <div
          class="hidden border-r border-slate-200/80 bg-[#f8f9fc] p-4 md:col-span-3 md:flex md:h-[430px] md:flex-col md:justify-between dark:border-white/8 dark:bg-[#070b18]"
        >
          <div>
            <div class="flex items-center gap-2.5 px-2 pb-4">
              <img
                :src="withBase('/bubblepilot-icon.png')"
                alt="BubblePilot"
                class="h-7 w-7 rounded-lg shadow-xs"
              />
              <div>
                <div class="text-xs font-bold text-slate-900 dark:text-white">
                  BubblePilot
                </div>
                <div class="text-[10px] font-medium text-emerald-600 dark:text-emerald-400">
                  {{ t("● NAS 私有运行中", "● Running on NAS") }}
                </div>
              </div>
            </div>

            <div class="space-y-1 text-xs">
              <button
                v-for="(slide, idx) in slides"
                :key="slide.id"
                type="button"
                :aria-pressed="idx === activeIndex"
                class="flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-left font-medium transition"
                :class="
                  idx === activeIndex
                    ? 'bg-sky-500/12 text-sky-700 ring-1 ring-sky-500/25 dark:bg-sky-500/15 dark:text-sky-300 dark:ring-sky-400/30'
                    : 'text-slate-500 hover:bg-slate-200/60 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/[0.04] dark:hover:text-slate-200'
                "
                @click="scrollToSlide(idx)"
              >
                <span>{{ slide.tab }}</span>
                <span class="font-mono text-[10px] opacity-60">0{{ idx + 1 }}</span>
              </button>
            </div>
          </div>

          <div
            class="rounded-xl border border-slate-200/80 bg-white p-3 text-[11px] dark:border-white/8 dark:bg-white/[0.03]"
          >
            <div class="flex items-center justify-between text-slate-500 dark:text-slate-400">
              <span>PostgreSQL 16</span>
              <span class="font-medium text-emerald-600 dark:text-emerald-400">Healthy</span>
            </div>
            <div class="mt-1.5 flex items-center justify-between text-slate-500 dark:text-slate-400">
              <span>BlueBubbles</span>
              <span class="font-medium text-emerald-600 dark:text-emerald-400">200 OK</span>
            </div>
            <div class="mt-1.5 flex items-center justify-between text-slate-500 dark:text-slate-400">
              <span>{{ t("MCP 容器", "MCP services") }}</span>
              <span class="font-medium text-sky-600 dark:text-sky-300">7 / 7 Ready</span>
            </div>
          </div>
        </div>

        <!-- Horizontal Scroll-Snap Slide Track (Uniform Fixed Height!) -->
        <div
          ref="trackRef"
          class="bp-snap-track h-[460px] md:col-span-9 lg:h-[430px]"
          @scroll="handleTrackScroll"
        >
          <!-- SLIDE 1: OVERVIEW + CHARTS -->
          <div class="bp-snap-slide flex flex-col justify-center-safe overflow-y-auto p-3 sm:p-5 lg:p-6">
            <div class="space-y-4">
              <div class="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div
                  class="rounded-2xl border border-slate-200/80 bg-[#f8f9fc] p-3.5 dark:border-white/8 dark:bg-white/[0.03]"
                >
                  <div class="text-[11px] text-slate-500 dark:text-slate-400">{{ t("今日归档消息", "Messages today") }}</div>
                  <div class="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">348</div>
                  <div class="mt-0.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                    {{ t("100% 本地落库", "Stored locally") }}
                  </div>
                </div>
                <div
                  class="rounded-2xl border border-slate-200/80 bg-[#f8f9fc] p-3.5 dark:border-white/8 dark:bg-white/[0.03]"
                >
                  <div class="text-[11px] text-slate-500 dark:text-slate-400">{{ t("Prompt 缓存命中", "Cache hits") }}</div>
                  <div class="mt-1 text-2xl font-extrabold text-[#0071e3] dark:text-sky-400">92.4%</div>
                  <div class="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">{{ t("省 68% 重复消耗", "68% fewer tokens") }}</div>
                </div>
                <div
                  class="rounded-2xl border border-slate-200/80 bg-[#f8f9fc] p-3.5 dark:border-white/8 dark:bg-white/[0.03]"
                >
                  <div class="text-[11px] text-slate-500 dark:text-slate-400">{{ t("活跃插件工具", "Active tools") }}</div>
                  <div class="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">39</div>
                  <div class="mt-0.5 text-[11px] font-medium text-amber-600 dark:text-amber-300">
                    {{ t("0 项待复核", "No pending reviews") }}
                  </div>
                </div>
                <div
                  class="rounded-2xl border border-slate-200/80 bg-[#f8f9fc] p-3.5 dark:border-white/8 dark:bg-white/[0.03]"
                >
                  <div class="text-[11px] text-slate-500 dark:text-slate-400">{{ t("平均首字响应", "First token") }}</div>
                  <div class="mt-1 text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">1.2s</div>
                  <div class="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">{{ t("支持备用模型", "Fallback enabled") }}</div>
                </div>
              </div>

              <div class="grid gap-4 lg:grid-cols-12">
                <!-- Area Chart -->
                <div
                  class="rounded-2xl border border-slate-200/80 bg-[#f8f9fc] p-4 lg:col-span-7 dark:border-white/8 dark:bg-white/[0.03]"
                >
                  <div class="flex items-center justify-between">
                    <div>
                      <div class="text-xs font-semibold text-slate-900 dark:text-white">
                        {{ t("7 日缓存命中率", "Cache hits · 7 days") }}
                      </div>
                      <div class="text-[11px] text-slate-500 dark:text-slate-400">
                        {{ t("固定记忆前缀与工具列表", "Stable tool and memory prefix") }}
                      </div>
                    </div>
                    <span
                      class="rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-300"
                    >
                      +18.6%
                    </span>
                  </div>
                  <svg viewBox="0 0 360 116" class="mt-3 h-20 w-full sm:h-28">
                    <defs>
                      <linearGradient id="bpCacheFillLight" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#0a84ff" stop-opacity="0.34" />
                        <stop offset="100%" stop-color="#0a84ff" stop-opacity="0.02" />
                      </linearGradient>
                    </defs>
                    <g stroke="currentColor" stroke-opacity="0.09" stroke-width="1">
                      <line x1="0" y1="24" x2="360" y2="24" />
                      <line x1="0" y1="58" x2="360" y2="58" />
                      <line x1="0" y1="92" x2="360" y2="92" />
                    </g>
                    <path
                      d="M0,76 C45,68 72,54 120,42 C168,30 204,26 240,22 C282,18 318,15 360,13 L360,116 L0,116 Z"
                      fill="url(#bpCacheFillLight)"
                    />
                    <path
                      d="M0,76 C45,68 72,54 120,42 C168,30 204,26 240,22 C282,18 318,15 360,13"
                      fill="none"
                      stroke="#0a84ff"
                      stroke-width="2.5"
                      stroke-linecap="round"
                    />
                    <g fill="#0a84ff" stroke="#ffffff" stroke-width="2">
                      <circle cx="60" cy="62" r="3.5" />
                      <circle cx="120" cy="42" r="3.5" />
                      <circle cx="180" cy="29" r="3.5" />
                      <circle cx="240" cy="22" r="3.5" />
                      <circle cx="300" cy="16" r="3.5" />
                      <circle cx="352" cy="13" r="4" fill="#10b981" />
                    </g>
                    <g fill="#64748b" font-size="10" font-family="monospace">
                      <text x="4" y="110">Mon</text>
                      <text x="64" y="110">Tue</text>
                      <text x="124" y="110">Wed</text>
                      <text x="184" y="110">Thu</text>
                      <text x="244" y="110">Fri</text>
                      <text x="304" y="110">Sat</text>
                      <text x="336" y="110">Sun</text>
                    </g>
                  </svg>
                </div>

                <!-- Inner LAN Adapters -->
                <div
                  class="hidden lg:block rounded-2xl border border-slate-200/80 bg-[#f8f9fc] p-4 lg:col-span-5 dark:border-white/8 dark:bg-white/[0.03]"
                >
                  <div class="text-xs font-semibold text-slate-900 dark:text-white">
                    {{ t("局域网插件实时状态", "Local plugin status") }}
                  </div>
                  <div class="mt-3 space-y-2 text-xs">
                    <div
                      class="flex items-center justify-between rounded-xl bg-white px-3 py-2 shadow-2xs dark:bg-white/[0.04]"
                    >
                      <span class="flex items-center gap-2 font-medium text-slate-700 dark:text-slate-200">
                        <Film class="h-3.5 w-3.5 text-violet-500" /> MoviePilot + Jellyfin
                      </span>
                      <span class="font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                        17 tools
                      </span>
                    </div>
                    <div
                      class="flex items-center justify-between rounded-xl bg-white px-3 py-2 shadow-2xs dark:bg-white/[0.04]"
                    >
                      <span class="flex items-center gap-2 font-medium text-slate-700 dark:text-slate-200">
                        <Home class="h-3.5 w-3.5 text-amber-500" /> Home Assistant
                      </span>
                      <span class="font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                        LAN 12ms
                      </span>
                    </div>
                    <div
                      class="flex items-center justify-between rounded-xl bg-white px-3 py-2 shadow-2xs dark:bg-white/[0.04]"
                    >
                      <span class="flex items-center gap-2 font-medium text-slate-700 dark:text-slate-200">
                        <Cpu class="h-3.5 w-3.5 text-sky-500" /> OpenSandbox
                      </span>
                      <span class="font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                        Isolated
                      </span>
                    </div>
                    <div
                      class="flex items-center justify-between rounded-xl bg-white px-3 py-2 shadow-2xs dark:bg-white/[0.04]"
                    >
                      <span class="flex items-center gap-2 font-medium text-slate-700 dark:text-slate-200">
                        <Activity class="h-3.5 w-3.5 text-rose-500" /> ParrotBox TTS
                      </span>
                      <span class="font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                        Ready
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- SLIDE 2: VISUAL WORKFLOW CANVAS -->
          <div class="bp-snap-slide flex flex-col justify-center-safe overflow-y-auto p-3 sm:p-5 lg:p-6">
            <div class="space-y-4">
              <div
                class="rounded-2xl border border-slate-200/80 bg-[#f8f9fc] p-4 sm:p-5 dark:border-white/8 dark:bg-[#050814]"
              >
                <div class="mb-3 flex items-center justify-between text-xs">
                  <span class="font-semibold text-slate-900 dark:text-white">
                    {{ t("Vue Flow 可视化执行编排", "Workflow trace") }}
                  </span>
                  <span
                    class="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-300"
                  >
                    {{ t("execution #8f2c · 幂等锁已验证", "Run #8f2c · Lock verified") }}
                  </span>
                </div>
                <svg viewBox="0 0 640 185" class="w-full">
                  <path
                    d="M118,52 L172,52 M292,52 L346,52 M466,52 L520,52 M406,86 L406,126 L232,126"
                    fill="none"
                    stroke="#0a84ff"
                    stroke-width="2"
                    class="bp-flow-line"
                  />
                  <g transform="translate(10, 20)">
                    <rect width="108" height="64" rx="12" class="fill-white stroke-sky-500/50 dark:fill-[#0f172a]" />
                    <text x="12" y="25" fill="#0a84ff" font-size="10" font-weight="700">TRIGGER</text>
                    <text x="12" y="45" class="fill-slate-900 dark:fill-slate-50" font-size="12" font-weight="600">{{ t("入站消息去重", "Deduplicate") }}</text>
                  </g>
                  <g transform="translate(172, 20)">
                    <rect width="120" height="64" rx="12" class="fill-white stroke-violet-500/50 dark:fill-[#0f172a]" />
                    <text x="12" y="25" fill="#8b5cf6" font-size="10" font-weight="700">MULTIMODAL</text>
                    <text x="12" y="45" class="fill-slate-900 dark:fill-slate-50" font-size="12" font-weight="600">{{ t("语音转写与识图", "Voice and images") }}</text>
                  </g>
                  <g transform="translate(346, 20)">
                    <rect width="120" height="64" rx="12" class="fill-white stroke-emerald-500/55 dark:fill-[#0f172a]" />
                    <text x="12" y="25" fill="#10b981" font-size="10" font-weight="700">AGENT LOOP</text>
                    <text x="12" y="45" class="fill-slate-900 dark:fill-slate-50" font-size="12" font-weight="600">{{ t("记忆 + MCP 协同", "Memory and tools") }}</text>
                  </g>
                  <g transform="translate(520, 20)">
                    <rect width="110" height="64" rx="12" fill="#0a84ff" />
                    <text x="12" y="25" fill="#dbeafe" font-size="10" font-weight="700">DELIVERY</text>
                    <text x="12" y="45" fill="#ffffff" font-size="12" font-weight="600">{{ t("iMessage 回复", "Reply in Messages") }}</text>
                  </g>
                  <g transform="translate(88, 108)">
                    <rect width="244" height="58" rx="12" class="fill-emerald-50 stroke-emerald-500/50 dark:fill-[#091916]" />
                    <text x="14" y="24" fill="#059669" class="dark:fill-emerald-400" font-size="10" font-weight="700">
                      CODE-LEVEL HARD GUARDRAIL
                    </text>
                    <text x="14" y="44" class="fill-slate-700 dark:fill-slate-200" font-size="11.5">
                      {{ t("作用域算权 → Schema 裁剪 → 403 复检", "Check access → Filter tools → Recheck") }}
                    </text>
                  </g>
                </svg>
              </div>

              <div class="grid grid-cols-3 gap-1.5 text-xs sm:gap-3">
                <div class="rounded-xl border border-slate-200/80 bg-[#f8f9fc] p-3 dark:border-white/8 dark:bg-white/[0.03]">
                  <div class="text-slate-500 dark:text-slate-400">{{ t("入站标准化", "Normalize") }}</div>
                  <div class="mt-1 font-mono font-semibold text-emerald-600 dark:text-emerald-400">14 ms ✓</div>
                </div>
                <div class="rounded-xl border border-slate-200/80 bg-[#f8f9fc] p-3 dark:border-white/8 dark:bg-white/[0.03]">
                  <div class="text-slate-500 dark:text-slate-400">{{ t("MCP 工具调用", "MCP call") }}</div>
                  <div class="mt-1 font-mono font-semibold text-[#0071e3] dark:text-sky-400">1.1 s (2 calls)</div>
                </div>
                <div class="rounded-xl border border-slate-200/80 bg-[#f8f9fc] p-3 dark:border-white/8 dark:bg-white/[0.03]">
                  <div class="text-slate-500 dark:text-slate-400">{{ t("失败后台重试", "Retry") }}</div>
                  <div class="mt-1 font-mono font-semibold text-amber-600 dark:text-amber-300">{{ t("已开启", "On") }}</div>
                </div>
              </div>
            </div>
          </div>

          <!-- SLIDE 3: ROLE MEMORY -->
          <div class="bp-snap-slide flex flex-col justify-center-safe overflow-y-auto p-3 sm:p-5 lg:p-6">
            <div class="space-y-4">
              <div
                class="rounded-2xl border border-slate-200/80 bg-[#f8f9fc] p-4 dark:border-white/8 dark:bg-white/[0.03]"
              >
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div class="flex items-center gap-2">
                    <Brain class="h-4 w-4 text-[#0071e3] dark:text-sky-400" />
                    <span class="text-sm font-semibold text-slate-900 dark:text-white">
                      {{ t("CHAT_MEMORY · 幸福小窝（v12）", "CHAT_MEMORY · Family (v12)") }}
                    </span>
                  </div>
                  <span class="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    {{ t("1,640 / 2,000 字符（软目标 85%）", "1,640 / 2,000 characters · 85% target") }}
                  </span>
                </div>
                <div class="mt-2.5 h-2 overflow-hidden rounded-full bg-slate-200/90 dark:bg-white/10">
                  <div class="h-full w-[82%] rounded-full bg-gradient-to-r from-[#0071e3] to-emerald-400" />
                </div>

                <div
                  class="mt-3 space-y-1.5 rounded-xl border border-slate-200/70 bg-white p-3.5 font-mono text-xs leading-relaxed text-slate-700 dark:border-white/8 dark:bg-[#050814] dark:text-slate-300"
                >
                  <div class="font-bold text-[#0071e3] dark:text-sky-400">{{ t("## 成员印象与偏好", "## Preferences") }}</div>
                  <div>{{ t("- 爸爸：偏爱硬科幻与纪录片，客厅电视优先播放 4K", "– Dad likes sci-fi and documentaries in 4K.") }}</div>
                  <div>{{ t("- 妈妈：习惯在群里发语音点片，不喜欢恐怖惊悚题材", "– Mom sends voice requests and skips horror movies.") }}</div>
                  <div class="pt-1 font-bold text-[#0071e3] dark:text-sky-400">{{ t("## 群聊背景与有效约定", "## Plans") }}</div>
                  <div class="rounded bg-amber-500/12 px-2 py-1 text-amber-800 dark:text-amber-200">
                    {{ t("- [锁定] 每周五 18:00 自动检查家庭影音库追剧进度并提醒选片", "– [Locked] Check the library every Friday at 6 pm for movie night.") }}
                  </div>
                  <div class="pt-1 font-bold text-[#0071e3] dark:text-sky-400">{{ t("## 持续跟进事项", "## Follow-up") }}</div>
                  <div>{{ t("- 已订阅《星际远航》（2026），下载刮削完成后自动通知全群", "– Notify the family when Starbound (2026) arrives.") }}</div>
                </div>
              </div>

              <div class="hidden gap-2.5 text-xs sm:grid sm:grid-cols-2">
                <div
                  class="flex items-center gap-2 rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-2.5 text-emerald-800 dark:text-emerald-200"
                >
                  <CheckCircle2 class="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span>{{ t("玩梗起哄自动拦截 · 未污染长期记忆", "Jokes filtered out") }}</span>
                </div>
                <div
                  class="flex items-center gap-2 rounded-xl border border-sky-500/25 bg-sky-500/10 px-3.5 py-2.5 text-sky-800 dark:text-sky-200"
                >
                  <ShieldCheck class="h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" />
                  <span>{{ t("跨群隔离 · 版本 Diff 一键回滚", "Version history and rollback") }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- SLIDE 4: PERMISSIONS PREVIEW -->
          <div class="bp-snap-slide flex flex-col justify-center-safe overflow-y-auto p-3 sm:p-5 lg:p-6">
            <div class="space-y-3.5">
              <div class="flex items-center justify-between text-xs">
                <span class="font-semibold text-slate-900 dark:text-white">
                  {{ t("多维度三色风险授权预览", "Tool access by chat") }}
                </span>
                <span class="text-slate-500 dark:text-slate-400">
                  {{ t("绿=只读 · 黄=写入 · 红=高危", "Read · Write · High risk") }}
                </span>
              </div>
              <div
                v-for="row in [
                  { scope: t('默认基线规则', 'Default'), mp: [1, 0, 0], ha: [1, 0, 0], pb: [1, 0, 0] },
                  { scope: t('幸福小窝（家庭群）', 'Family'), mp: [1, 1, 0], ha: [1, 0, 0], pb: [1, 1, 0] },
                  { scope: t('管理员私聊', 'Admin DM'), mp: [1, 1, 1], ha: [1, 0, 0], pb: [1, 1, 1] },
                ]"
                :key="row.scope"
                class="grid grid-cols-4 items-center gap-3 rounded-2xl border border-slate-200/80 bg-[#f8f9fc] px-4 py-3.5 text-xs dark:border-white/8 dark:bg-white/[0.03]"
              >
                <div class="font-semibold text-slate-900 dark:text-white">{{ row.scope }}</div>
                <div class="flex items-center gap-1.5">
                  <span class="text-slate-500 dark:text-slate-400">MP</span>
                  <span class="inline-flex gap-0.5 rounded bg-slate-200/80 p-0.5 dark:bg-white/10">
                    <span class="h-3 w-3 rounded-sm" :class="row.mp[0] ? 'bg-emerald-500' : 'bg-slate-300/60 dark:bg-white/10'" />
                    <span class="h-3 w-3 rounded-sm" :class="row.mp[1] ? 'bg-amber-500' : 'bg-slate-300/60 dark:bg-white/10'" />
                    <span class="h-3 w-3 rounded-sm" :class="row.mp[2] ? 'bg-rose-500' : 'bg-slate-300/60 dark:bg-white/10'" />
                  </span>
                </div>
                <div class="flex items-center gap-1.5">
                  <span class="text-slate-500 dark:text-slate-400">HA</span>
                  <span class="inline-flex gap-0.5 rounded bg-slate-200/80 p-0.5 dark:bg-white/10">
                    <span class="h-3 w-3 rounded-sm" :class="row.ha[0] ? 'bg-emerald-500' : 'bg-slate-300/60 dark:bg-white/10'" />
                    <span class="h-3 w-3 rounded-sm" :class="row.ha[1] ? 'bg-amber-500' : 'bg-slate-300/60 dark:bg-white/10'" />
                    <span class="h-3 w-3 rounded-sm" :class="row.ha[2] ? 'bg-rose-500' : 'bg-slate-300/60 dark:bg-white/10'" />
                  </span>
                </div>
                <div class="flex items-center gap-1.5">
                  <span class="text-slate-500 dark:text-slate-400">PB</span>
                  <span class="inline-flex gap-0.5 rounded bg-slate-200/80 p-0.5 dark:bg-white/10">
                    <span class="h-3 w-3 rounded-sm" :class="row.pb[0] ? 'bg-emerald-500' : 'bg-slate-300/60 dark:bg-white/10'" />
                    <span class="h-3 w-3 rounded-sm" :class="row.pb[1] ? 'bg-amber-500' : 'bg-slate-300/60 dark:bg-white/10'" />
                    <span class="h-3 w-3 rounded-sm" :class="row.pb[2] ? 'bg-rose-500' : 'bg-slate-300/60 dark:bg-white/10'" />
                  </span>
                </div>
              </div>
              <div
                class="rounded-2xl border border-emerald-500/25 bg-emerald-500/10 p-3.5 text-xs text-emerald-800 dark:text-emerald-200"
              >
                {{ t("MP 代表 MoviePilot，HA 代表 Home Assistant，PB 代表 ParrotBox。灰色方块表示未授权或不支持。", "MP = MoviePilot, HA = Home Assistant, PB = ParrotBox. Gray squares indicate unavailable tools.") }}
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom Caption Bar + Dot Indicators (No Timer Bar!) -->
      <div
        class="grid items-center gap-4 border-t border-slate-200/80 bg-[#f6f7fb]/95 px-5 py-4 sm:px-6 lg:grid-cols-12 dark:border-white/10 dark:bg-[#0b1124]/95"
      >
        <div class="lg:col-span-6">
          <div class="flex items-center justify-between gap-2.5 sm:justify-start">
            <span
              class="rounded-md bg-sky-500/12 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#0071e3] dark:text-sky-300"
            >
              {{ currentSlide.badge }}
            </span>
            <div class="flex items-center gap-1.5">
              <button
                v-for="(s, idx) in slides"
                :key="s.id"
                type="button"
                class="h-1.5 cursor-pointer rounded-full transition-all"
                :class="
                  idx === activeIndex
                    ? 'w-5 bg-[#0071e3] dark:bg-sky-400'
                    : 'w-1.5 bg-slate-300 hover:bg-slate-400 dark:bg-white/20'
                "
                :aria-label="s.tab"
                @click="scrollToSlide(idx)"
              />
            </div>
          </div>
          <div class="grid">
            <div v-for="(slide, idx) in slides" :key="slide.id" class="col-start-1 row-start-1" :class="{ invisible: idx !== activeIndex }">
              <div class="mt-1.5 text-base font-bold text-slate-900 dark:text-white">{{ slide.title }}</div>
              <p class="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{{ slide.subtitle }}</p>
            </div>
          </div>
        </div>

        <div class="hidden grid-cols-2 gap-2 text-xs text-slate-600 lg:grid lg:col-span-6 dark:text-slate-300">
          <div
            v-for="b in currentSlide.bullets"
            :key="b"
            class="flex items-center gap-1.5 rounded-xl border border-slate-200/80 bg-white px-3 py-1.5 dark:border-white/8 dark:bg-white/[0.03]"
          >
            <span class="h-1.5 w-1.5 shrink-0 rounded-full bg-[#0071e3] dark:bg-sky-400" />
            <span class="truncate">{{ b }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
