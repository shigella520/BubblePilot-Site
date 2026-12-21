<script setup lang="ts">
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

interface SlideMeta {
  id: string;
  tab: string;
  url: string;
  badge: string;
  title: string;
  subtitle: string;
  bullets: string[];
}

const slides: SlideMeta[] = [
  {
    id: "overview",
    tab: "总览",
    url: "bubblepilot.local / dashboard",
    badge: "运行示例 · 01 / 04",
    title: "查看消息、模型与插件状态",
    subtitle:
      "对照七天的缓存命中率，检查模型响应和家庭服务的连接情况。",
    bullets: [
      "92.4% 前缀缓存命中率曲线",
      "家庭群 / 好友群活跃分布",
      "7 个内网 MCP 适配器实时探活",
      "主备模型异常 <1s 自动降级",
    ],
  },
  {
    id: "workflow",
    tab: "工作流",
    url: "bubblepilot.local / workflows / family-bot",
    badge: "节点编排 · 02 / 04",
    title: "追踪工作流的每一步",
    subtitle:
      "从消息去重、语音转写到工具调用，逐个节点检查耗时和结果。",
    bullets: [
      "统一消息信封幂等防重发",
      "支持语音转写与原生多模态识图",
      "后台异步重试不卡前端超时",
      "节点耗时与 Token 精细诊断",
    ],
  },
  {
    id: "memory",
    tab: "记忆",
    url: "bubblepilot.local / automation / role-memory",
    badge: "透明可控 · 03 / 04",
    title: "管理每个群的独立记忆",
    subtitle:
      "查看偏好和待办，锁定重要约定。需要时可以回到之前的版本。",
    bullets: [
      "单聊与全局认知双层隔离",
      "玩梗起哄与跨群泄露自动拦截",
      "85% 软目标 + 2 轮无日志纯压缩",
      "不可变版本历史与证据消息溯源",
    ],
  },
  {
    id: "permissions",
    tab: "权限",
    url: "bubblepilot.local / plugins / authorizations",
    badge: "授权策略 · 04 / 04",
    title: "按聊天分配插件权限",
    subtitle:
      "允许家人在群里查片和订阅，把删除影片的权限留给管理员私聊。",
    bullets: [
      "三色风险分层批量授权",
      "默认规则继承 + 单聊特例覆盖",
      "Schema 过滤未授权工具",
      "撤销授权后拦截并记录",
    ],
  },
];

const activeIndex = ref(0);
const trackRef = ref<HTMLElement | null>(null);
const frameRef = ref<HTMLElement | null>(null);
const scrollTilt = ref(0);
const scrollScale = ref(1);

const currentSlide = computed(() => slides[activeIndex.value] ?? slides[0]!);

function scrollToSlide(idx: number) {
  const clamped = (idx + slides.length) % slides.length;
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
    if (idx >= 0 && idx < slides.length && idx !== activeIndex.value) {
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
            示例数据
          </span>
          <button
            type="button"
            class="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:border-sky-400 hover:text-slate-900 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
            aria-label="上一页"
            @click="scrollToSlide(activeIndex - 1)"
          >
            <ChevronLeft class="h-4 w-4" />
          </button>
          <button
            type="button"
            class="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:border-sky-400 hover:text-slate-900 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
            aria-label="下一页"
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
                  ● NAS 私有运行中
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
              <span>MCP 容器</span>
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
                  <div class="text-[11px] text-slate-500 dark:text-slate-400">今日归档消息</div>
                  <div class="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">348</div>
                  <div class="mt-0.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                    100% 本地落库
                  </div>
                </div>
                <div
                  class="rounded-2xl border border-slate-200/80 bg-[#f8f9fc] p-3.5 dark:border-white/8 dark:bg-white/[0.03]"
                >
                  <div class="text-[11px] text-slate-500 dark:text-slate-400">Prompt 缓存命中</div>
                  <div class="mt-1 text-2xl font-extrabold text-[#0071e3] dark:text-sky-400">92.4%</div>
                  <div class="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">省 68% 重复消耗</div>
                </div>
                <div
                  class="rounded-2xl border border-slate-200/80 bg-[#f8f9fc] p-3.5 dark:border-white/8 dark:bg-white/[0.03]"
                >
                  <div class="text-[11px] text-slate-500 dark:text-slate-400">活跃插件工具</div>
                  <div class="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">39</div>
                  <div class="mt-0.5 text-[11px] font-medium text-amber-600 dark:text-amber-300">
                    0 项待复核
                  </div>
                </div>
                <div
                  class="rounded-2xl border border-slate-200/80 bg-[#f8f9fc] p-3.5 dark:border-white/8 dark:bg-white/[0.03]"
                >
                  <div class="text-[11px] text-slate-500 dark:text-slate-400">平均首字响应</div>
                  <div class="mt-1 text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">1.2s</div>
                  <div class="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">支持备用模型</div>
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
                        7 日缓存命中率
                      </div>
                      <div class="text-[11px] text-slate-500 dark:text-slate-400">
                        固定记忆前缀与工具列表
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
                    局域网插件实时状态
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
                    Vue Flow 可视化执行编排
                  </span>
                  <span
                    class="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-300"
                  >
                    execution #8f2c · 幂等锁已验证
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
                    <text x="12" y="45" class="fill-slate-900 dark:fill-slate-50" font-size="12" font-weight="600">入站消息去重</text>
                  </g>
                  <g transform="translate(172, 20)">
                    <rect width="120" height="64" rx="12" class="fill-white stroke-violet-500/50 dark:fill-[#0f172a]" />
                    <text x="12" y="25" fill="#8b5cf6" font-size="10" font-weight="700">MULTIMODAL</text>
                    <text x="12" y="45" class="fill-slate-900 dark:fill-slate-50" font-size="12" font-weight="600">语音转写与识图</text>
                  </g>
                  <g transform="translate(346, 20)">
                    <rect width="120" height="64" rx="12" class="fill-white stroke-emerald-500/55 dark:fill-[#0f172a]" />
                    <text x="12" y="25" fill="#10b981" font-size="10" font-weight="700">AGENT LOOP</text>
                    <text x="12" y="45" class="fill-slate-900 dark:fill-slate-50" font-size="12" font-weight="600">记忆 + MCP 协同</text>
                  </g>
                  <g transform="translate(520, 20)">
                    <rect width="110" height="64" rx="12" fill="#0a84ff" />
                    <text x="12" y="25" fill="#dbeafe" font-size="10" font-weight="700">DELIVERY</text>
                    <text x="12" y="45" fill="#ffffff" font-size="12" font-weight="600">iMessage 回复</text>
                  </g>
                  <g transform="translate(88, 108)">
                    <rect width="244" height="58" rx="12" class="fill-emerald-50 stroke-emerald-500/50 dark:fill-[#091916]" />
                    <text x="14" y="24" fill="#059669" class="dark:fill-emerald-400" font-size="10" font-weight="700">
                      CODE-LEVEL HARD GUARDRAIL
                    </text>
                    <text x="14" y="44" class="fill-slate-700 dark:fill-slate-200" font-size="11.5">
                      作用域算权 → Schema 裁剪 → 403 复检
                    </text>
                  </g>
                </svg>
              </div>

              <div class="grid grid-cols-3 gap-1.5 text-xs sm:gap-3">
                <div class="rounded-xl border border-slate-200/80 bg-[#f8f9fc] p-3 dark:border-white/8 dark:bg-white/[0.03]">
                  <div class="text-slate-500 dark:text-slate-400">入站标准化</div>
                  <div class="mt-1 font-mono font-semibold text-emerald-600 dark:text-emerald-400">14 ms ✓</div>
                </div>
                <div class="rounded-xl border border-slate-200/80 bg-[#f8f9fc] p-3 dark:border-white/8 dark:bg-white/[0.03]">
                  <div class="text-slate-500 dark:text-slate-400">MCP 工具调用</div>
                  <div class="mt-1 font-mono font-semibold text-[#0071e3] dark:text-sky-400">1.1 s (2 calls)</div>
                </div>
                <div class="rounded-xl border border-slate-200/80 bg-[#f8f9fc] p-3 dark:border-white/8 dark:bg-white/[0.03]">
                  <div class="text-slate-500 dark:text-slate-400">失败后台重试</div>
                  <div class="mt-1 font-mono font-semibold text-amber-600 dark:text-amber-300">已开启</div>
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
                      CHAT_MEMORY · 幸福小窝（v12）
                    </span>
                  </div>
                  <span class="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    1,640 / 2,000 字符（软目标 85%）
                  </span>
                </div>
                <div class="mt-2.5 h-2 overflow-hidden rounded-full bg-slate-200/90 dark:bg-white/10">
                  <div class="h-full w-[82%] rounded-full bg-gradient-to-r from-[#0071e3] to-emerald-400" />
                </div>

                <div
                  class="mt-3 space-y-1.5 rounded-xl border border-slate-200/70 bg-white p-3.5 font-mono text-xs leading-relaxed text-slate-700 dark:border-white/8 dark:bg-[#050814] dark:text-slate-300"
                >
                  <div class="font-bold text-[#0071e3] dark:text-sky-400">## 成员印象与偏好</div>
                  <div>- 爸爸：偏爱硬科幻与纪录片，客厅电视优先播放 4K</div>
                  <div>- 妈妈：习惯在群里发语音点片，不喜欢恐怖惊悚题材</div>
                  <div class="pt-1 font-bold text-[#0071e3] dark:text-sky-400">## 群聊背景与有效约定</div>
                  <div class="rounded bg-amber-500/12 px-2 py-1 text-amber-800 dark:text-amber-200">
                    - [锁定] 每周五 18:00 自动检查家庭影音库追剧进度并提醒选片
                  </div>
                  <div class="pt-1 font-bold text-[#0071e3] dark:text-sky-400">## 持续跟进事项</div>
                  <div>- 已订阅《星际远航》（2026），下载刮削完成后自动通知全群</div>
                </div>
              </div>

              <div class="hidden gap-2.5 text-xs sm:grid sm:grid-cols-2">
                <div
                  class="flex items-center gap-2 rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-2.5 text-emerald-800 dark:text-emerald-200"
                >
                  <CheckCircle2 class="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span>玩梗起哄自动拦截 · 未污染长期记忆</span>
                </div>
                <div
                  class="flex items-center gap-2 rounded-xl border border-sky-500/25 bg-sky-500/10 px-3.5 py-2.5 text-sky-800 dark:text-sky-200"
                >
                  <ShieldCheck class="h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" />
                  <span>跨群隔离 · 版本 Diff 一键回滚</span>
                </div>
              </div>
            </div>
          </div>

          <!-- SLIDE 4: PERMISSIONS PREVIEW -->
          <div class="bp-snap-slide flex flex-col justify-center-safe overflow-y-auto p-3 sm:p-5 lg:p-6">
            <div class="space-y-3.5">
              <div class="flex items-center justify-between text-xs">
                <span class="font-semibold text-slate-900 dark:text-white">
                  多维度三色风险授权预览
                </span>
                <span class="text-slate-500 dark:text-slate-400">
                  绿=只读 · 黄=写入 · 红=高危
                </span>
              </div>
              <div
                v-for="row in [
                  { scope: '默认基线规则', mp: [1, 0, 0], ha: [1, 0, 0], pb: [1, 0, 0] },
                  { scope: '幸福小窝（家庭群）', mp: [1, 1, 0], ha: [1, 0, 0], pb: [1, 1, 0] },
                  { scope: '管理员私聊', mp: [1, 1, 1], ha: [1, 0, 0], pb: [1, 1, 1] },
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
                MP 代表 MoviePilot，HA 代表 Home Assistant，PB 代表 ParrotBox。灰色方块表示未授权或不支持。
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
