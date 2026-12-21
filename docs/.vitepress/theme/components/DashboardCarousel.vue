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
  Database,
  Film,
  Home,
  Lock,
  Pause,
  Play,
  ShieldCheck,
  Sparkles,
  Workflow,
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
    tab: "全局总览与图表",
    url: "bubblepilot.local / dashboard",
    badge: "实时态势 · 01 / 04",
    title: "消息归档、缓存命中与内网插件一屏掌控",
    subtitle: "PostgreSQL 权威数据驱动，实时观测 Prompt Cache 命中率、多模型路由状态与全部 MCP 容器健康。",
    bullets: [
      "92.4% 前缀缓存命中率曲线",
      "家庭群 / 好友群活跃分布",
      "7 个内网 MCP 适配器实时探活",
      "主备模型异常 <1s 自动降级",
    ],
  },
  {
    id: "workflow",
    tab: "可视化工作流",
    url: "bubblepilot.local / workflows / family-bot",
    badge: "节点编排 · 02 / 04",
    title: "拖拽编排工作流，每一步执行都可追溯解释",
    subtitle: "从 BlueBubbles 入站去重、语音转写、记忆注入到 MCP 工具协同与幂等回复，节点轨迹清晰透明。",
    bullets: [
      "统一消息信封幂等防重发",
      "支持语音转写与原生多模态识图",
      "后台异步重试不卡前端超时",
      "节点耗时与 Token 精细诊断",
    ],
  },
  {
    id: "memory",
    tab: "角色长期记忆",
    url: "bubblepilot.local / automation / role-memory",
    badge: "透明可控 · 03 / 04",
    title: "结构化 Markdown 记忆，防起哄、可锁定、一键回滚",
    subtitle: "按聊天物理隔离沉淀长期偏好与跟进事项，85% 软目标自动纯压缩，支持管理员 [锁定] 硬保护。",
    bullets: [
      "单聊与全局认知双层隔离",
      "玩梗起哄与跨群泄露自动拦截",
      "85% 软目标 + 2 轮无日志纯压缩",
      "不可变版本历史与证据消息溯源",
    ],
  },
  {
    id: "permissions",
    tab: "三色硬权限矩阵",
    url: "bubblepilot.local / plugins / authorizations",
    badge: "代码硬拦截 · 04 / 04",
    title: "工作流 × 聊天 × 读/写/高危，未授权工具物理不可见",
    subtitle: "家庭群只给查片与订阅，高危删片仅在管理员私聊开放；调用前后实时查库复检，绝不靠提示词赌运气。",
    bullets: [
      "三色风险分层批量授权",
      "默认规则继承 + 单聊特例覆盖",
      "Schema 物理裁剪防提示词注入",
      "中途撤权立即 403 熔断并审计",
    ],
  },
];

const activeIndex = ref(0);
const paused = ref(false);
let timer: ReturnType<typeof setInterval> | null = null;

const currentSlide = computed(() => slides[activeIndex.value] ?? slides[0]!);

function go(idx: number) {
  activeIndex.value = (idx + slides.length) % slides.length;
  restartTimer();
}

function next() {
  go(activeIndex.value + 1);
}

function prev() {
  go(activeIndex.value - 1);
}

function restartTimer() {
  if (timer) clearInterval(timer);
  timer = setInterval(() => {
    if (!paused.value) {
      activeIndex.value = (activeIndex.value + 1) % slides.length;
    }
  }, 6500);
}

onMounted(() => {
  restartTimer();
});

onBeforeUnmount(() => {
  if (timer) clearInterval(timer);
});
</script>

<template>
  <div
    class="mx-auto max-w-5xl"
    @mouseenter="paused = true"
    @mouseleave="paused = false"
  >
    <!-- Top Pill Tabs (MoviePilot style) -->
    <div class="mb-6 flex flex-wrap items-center justify-center gap-2">
      <button
        v-for="(slide, idx) in slides"
        :key="slide.id"
        type="button"
        class="bp-tab-pill"
        :class="{ 'is-active': idx === activeIndex }"
        @click="go(idx)"
      >
        <span>{{ slide.tab }}</span>
      </button>
    </div>

    <!-- macOS App Showcase Frame -->
    <div
      class="relative overflow-hidden rounded-[28px] border border-white/12 bg-[#080d1c] text-slate-100 shadow-[0_32px_90px_-24px_rgba(0,0,0,0.85)]"
    >
      <!-- Subtle top highlight edge -->
      <div
        class="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/50 to-transparent"
      />

      <!-- Window Chrome Bar -->
      <div
        class="flex items-center justify-between border-b border-white/10 bg-[#0b1124]/95 px-4 py-3 sm:px-5"
      >
        <div class="flex items-center gap-2">
          <span class="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span class="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span class="h-3 w-3 rounded-full bg-[#28c840]" />
        </div>

        <div
          class="hidden items-center gap-2 rounded-lg border border-white/8 bg-white/[0.04] px-3.5 py-1 font-mono text-xs text-slate-300 sm:flex"
        >
          <Lock class="h-3 w-3 text-emerald-400" />
          <span>{{ currentSlide.url }}</span>
        </div>

        <div class="flex items-center gap-1.5">
          <button
            type="button"
            class="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-300 transition hover:bg-white/10 hover:text-white"
            aria-label="上一页"
            @click="prev"
          >
            <ChevronLeft class="h-4 w-4" />
          </button>
          <button
            type="button"
            class="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-300 transition hover:bg-white/10 hover:text-white"
            aria-label="下一页"
            @click="next"
          >
            <ChevronRight class="h-4 w-4" />
          </button>
          <button
            type="button"
            class="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-300 transition hover:bg-white/10 hover:text-white"
            :aria-label="paused ? '继续轮播' : '暂停轮播'"
            @click="paused = !paused"
          >
            <Play v-if="paused" class="h-3.5 w-3.5" />
            <Pause v-else class="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <!-- Slide Stage -->
      <div class="grid min-h-[430px] md:grid-cols-12">
        <!-- Mini Sidebar (Desktop) -->
        <div
          class="hidden border-r border-white/8 bg-[#070b18] p-4 md:col-span-3 md:flex md:flex-col md:justify-between"
        >
          <div>
            <div class="flex items-center gap-2.5 px-2 pb-4">
              <img
                :src="withBase('/bubblepilot-icon.png')"
                alt="BubblePilot"
                class="h-7 w-7 rounded-lg"
              />
              <div>
                <div class="text-xs font-bold text-white">BubblePilot</div>
                <div class="text-[10px] text-emerald-400">● NAS 私有运行中</div>
              </div>
            </div>

            <div class="space-y-1 text-xs">
              <button
                v-for="(slide, idx) in slides"
                :key="slide.id"
                type="button"
                class="flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-left font-medium transition"
                :class="
                  idx === activeIndex
                    ? 'bg-sky-500/15 text-sky-300 ring-1 ring-sky-400/30'
                    : 'text-slate-400 hover:bg-white/[0.04] hover:text-slate-200'
                "
                @click="go(idx)"
              >
                <span>{{ slide.tab }}</span>
                <span class="font-mono text-[10px] opacity-60">0{{ idx + 1 }}</span>
              </button>
            </div>
          </div>

          <div class="rounded-xl border border-white/8 bg-white/[0.03] p-3 text-[11px]">
            <div class="flex items-center justify-between text-slate-400">
              <span>PostgreSQL 16</span>
              <span class="text-emerald-400">Healthy</span>
            </div>
            <div class="mt-1.5 flex items-center justify-between text-slate-400">
              <span>BlueBubbles</span>
              <span class="text-emerald-400">200 OK</span>
            </div>
            <div class="mt-1.5 flex items-center justify-between text-slate-400">
              <span>MCP 容器</span>
              <span class="text-sky-300">7 / 7 Ready</span>
            </div>
          </div>
        </div>

        <!-- Dynamic Canvas Content -->
        <div class="p-5 sm:p-6 md:col-span-9">
          <!-- SLIDE 1: OVERVIEW + CHARTS -->
          <div v-if="currentSlide.id === 'overview'" class="space-y-4">
            <div class="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div class="rounded-2xl border border-white/8 bg-white/[0.03] p-3.5">
                <div class="text-[11px] text-slate-400">今日归档消息</div>
                <div class="mt-1 text-2xl font-extrabold text-white">348</div>
                <div class="mt-0.5 text-[11px] text-emerald-400">100% 本地落库</div>
              </div>
              <div class="rounded-2xl border border-white/8 bg-white/[0.03] p-3.5">
                <div class="text-[11px] text-slate-400">Prompt 缓存命中</div>
                <div class="mt-1 text-2xl font-extrabold text-sky-400">92.4%</div>
                <div class="mt-0.5 text-[11px] text-slate-400">较未冻结省 68% 费用</div>
              </div>
              <div class="rounded-2xl border border-white/8 bg-white/[0.03] p-3.5">
                <div class="text-[11px] text-slate-400">活跃插件工具</div>
                <div class="mt-1 text-2xl font-extrabold text-white">39</div>
                <div class="mt-0.5 text-[11px] text-amber-300">0 待复核 · 硬隔离</div>
              </div>
              <div class="rounded-2xl border border-white/8 bg-white/[0.03] p-3.5">
                <div class="text-[11px] text-slate-400">平均首字响应</div>
                <div class="mt-1 text-2xl font-extrabold text-emerald-400">1.2s</div>
                <div class="mt-0.5 text-[11px] text-slate-400">多路由自动降级护航</div>
              </div>
            </div>

            <div class="grid gap-4 lg:grid-cols-12">
              <!-- Area Chart: Cache Hit Rate -->
              <div
                class="rounded-2xl border border-white/8 bg-white/[0.03] p-4 lg:col-span-7"
              >
                <div class="flex items-center justify-between">
                  <div>
                    <div class="text-xs font-semibold text-white">
                      7 日 Prompt Cache 命中率曲线
                    </div>
                    <div class="text-[11px] text-slate-400">
                      角色记忆前缀冻结 + 工具列表稳定
                    </div>
                  </div>
                  <span
                    class="rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[11px] text-emerald-300"
                  >
                    +18.6%
                  </span>
                </div>
                <svg viewBox="0 0 360 120" class="mt-3 h-32 w-full">
                  <defs>
                    <linearGradient id="bpCacheFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stop-color="#0A84FF" stop-opacity="0.45" />
                      <stop offset="100%" stop-color="#0A84FF" stop-opacity="0.02" />
                    </linearGradient>
                  </defs>
                  <g stroke="rgba(255,255,255,0.07)" stroke-width="1">
                    <line x1="0" y1="24" x2="360" y2="24" />
                    <line x1="0" y1="60" x2="360" y2="60" />
                    <line x1="0" y1="96" x2="360" y2="96" />
                  </g>
                  <path
                    d="M0,78 C45,70 72,56 120,44 C168,32 204,28 240,24 C282,20 318,17 360,15 L360,120 L0,120 Z"
                    fill="url(#bpCacheFill)"
                  />
                  <path
                    d="M0,78 C45,70 72,56 120,44 C168,32 204,28 240,24 C282,20 318,17 360,15"
                    fill="none"
                    stroke="#38bdf8"
                    stroke-width="2.5"
                    stroke-linecap="round"
                  />
                  <g fill="#38bdf8" stroke="#080d1c" stroke-width="2">
                    <circle cx="60" cy="64" r="3.5" />
                    <circle cx="120" cy="44" r="3.5" />
                    <circle cx="180" cy="31" r="3.5" />
                    <circle cx="240" cy="24" r="3.5" />
                    <circle cx="300" cy="18" r="3.5" />
                    <circle cx="352" cy="15" r="4" fill="#30d158" />
                  </g>
                  <g fill="#64748b" font-size="10" font-family="monospace">
                    <text x="4" y="114">Mon</text>
                    <text x="64" y="114">Tue</text>
                    <text x="124" y="114">Wed</text>
                    <text x="184" y="114">Thu</text>
                    <text x="244" y="114">Fri</text>
                    <text x="304" y="114">Sat</text>
                    <text x="336" y="114">Sun</text>
                  </g>
                </svg>
              </div>

              <!-- Live Inner LAN Adapters -->
              <div
                class="rounded-2xl border border-white/8 bg-white/[0.03] p-4 lg:col-span-5"
              >
                <div class="text-xs font-semibold text-white">局域网插件实时状态</div>
                <div class="mt-3 space-y-2.5 text-xs">
                  <div
                    class="flex items-center justify-between rounded-xl bg-white/[0.03] px-3 py-2"
                  >
                    <span class="flex items-center gap-2 text-slate-200">
                      <Film class="h-3.5 w-3.5 text-violet-400" /> MoviePilot + Jellyfin
                    </span>
                    <span class="font-mono text-[11px] text-emerald-400">17 tools</span>
                  </div>
                  <div
                    class="flex items-center justify-between rounded-xl bg-white/[0.03] px-3 py-2"
                  >
                    <span class="flex items-center gap-2 text-slate-200">
                      <Home class="h-3.5 w-3.5 text-amber-400" /> Home Assistant
                    </span>
                    <span class="font-mono text-[11px] text-emerald-400">LAN 12ms</span>
                  </div>
                  <div
                    class="flex items-center justify-between rounded-xl bg-white/[0.03] px-3 py-2"
                  >
                    <span class="flex items-center gap-2 text-slate-200">
                      <Cpu class="h-3.5 w-3.5 text-sky-400" /> OpenSandbox
                    </span>
                    <span class="font-mono text-[11px] text-emerald-400">Isolated</span>
                  </div>
                  <div
                    class="flex items-center justify-between rounded-xl bg-white/[0.03] px-3 py-2"
                  >
                    <span class="flex items-center gap-2 text-slate-200">
                      <Activity class="h-3.5 w-3.5 text-rose-400" /> ParrotBox TTS
                    </span>
                    <span class="font-mono text-[11px] text-emerald-400">Ready</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- SLIDE 2: VISUAL WORKFLOW CANVAS -->
          <div v-else-if="currentSlide.id === 'workflow'" class="space-y-4">
            <div
              class="rounded-2xl border border-white/8 bg-[#050814] p-4 sm:p-5"
            >
              <div class="mb-3 flex items-center justify-between text-xs">
                <span class="font-semibold text-white">Vue Flow 可视化执行编排</span>
                <span class="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                  execution #8f2c · 幂等锁已验证
                </span>
              </div>
              <svg viewBox="0 0 640 190" class="w-full">
                <!-- Animated connectors -->
                <path
                  d="M118,52 L172,52 M292,52 L346,52 M466,52 L520,52 M406,86 L406,126 L232,126"
                  fill="none"
                  stroke="#38bdf8"
                  stroke-width="2"
                  class="bp-flow-line"
                />
                <!-- Node 1 -->
                <g transform="translate(10, 20)">
                  <rect width="108" height="64" rx="12" fill="#0f172a" stroke="#38bdf8" stroke-opacity="0.5" />
                  <text x="12" y="25" fill="#38bdf8" font-size="10" font-weight="700">TRIGGER</text>
                  <text x="12" y="45" fill="#f8fafc" font-size="12" font-weight="600">入站消息去重</text>
                </g>
                <!-- Node 2 -->
                <g transform="translate(172, 20)">
                  <rect width="120" height="64" rx="12" fill="#0f172a" stroke="#a78bfa" stroke-opacity="0.55" />
                  <text x="12" y="25" fill="#c4b5fd" font-size="10" font-weight="700">MULTIMODAL</text>
                  <text x="12" y="45" fill="#f8fafc" font-size="12" font-weight="600">语音转写与识图</text>
                </g>
                <!-- Node 3 -->
                <g transform="translate(346, 20)">
                  <rect width="120" height="64" rx="12" fill="#0f172a" stroke="#34d399" stroke-opacity="0.6" />
                  <text x="12" y="25" fill="#6ee7b7" font-size="10" font-weight="700">AGENT LOOP</text>
                  <text x="12" y="45" fill="#f8fafc" font-size="12" font-weight="600">记忆 + MCP 协同</text>
                </g>
                <!-- Node 4 -->
                <g transform="translate(520, 20)">
                  <rect width="110" height="64" rx="12" fill="#0a84ff" fill-opacity="0.22" stroke="#0a84ff" />
                  <text x="12" y="25" fill="#93c5fd" font-size="10" font-weight="700">DELIVERY</text>
                  <text x="12" y="45" fill="#ffffff" font-size="12" font-weight="600">iMessage 回复</text>
                </g>
                <!-- Guardrail Node -->
                <g transform="translate(88, 108)">
                  <rect width="236" height="58" rx="12" fill="#091916" stroke="#10b981" stroke-opacity="0.55" />
                  <text x="14" y="24" fill="#34d399" font-size="10" font-weight="700">CODE-LEVEL HARD GUARDRAIL</text>
                  <text x="14" y="44" fill="#e2e8f0" font-size="11.5">作用域算权 → Schema 裁剪 → 403 实时复检</text>
                </g>
              </svg>
            </div>

            <div class="grid grid-cols-3 gap-3 text-xs">
              <div class="rounded-xl border border-white/8 bg-white/[0.03] p-3">
                <div class="text-slate-400">入站标准化</div>
                <div class="mt-1 font-mono font-semibold text-emerald-400">14 ms ✓</div>
              </div>
              <div class="rounded-xl border border-white/8 bg-white/[0.03] p-3">
                <div class="text-slate-400">MCP 工具调用</div>
                <div class="mt-1 font-mono font-semibold text-sky-400">1.1 s (2 calls)</div>
              </div>
              <div class="rounded-xl border border-white/8 bg-white/[0.03] p-3">
                <div class="text-slate-400">失败后台重试</div>
                <div class="mt-1 font-mono font-semibold text-amber-300">201 Async</div>
              </div>
            </div>
          </div>

          <!-- SLIDE 3: ROLE MEMORY -->
          <div v-else-if="currentSlide.id === 'memory'" class="space-y-4">
            <div class="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex items-center gap-2">
                  <Brain class="h-4 w-4 text-sky-400" />
                  <span class="text-sm font-semibold text-white">CHAT_MEMORY · 幸福小窝（v12）</span>
                </div>
                <span class="font-mono text-xs text-emerald-400">1,640 / 2,000 字符（软目标 85%）</span>
              </div>
              <div class="mt-2.5 h-2 overflow-hidden rounded-full bg-white/10">
                <div class="h-full w-[82%] rounded-full bg-gradient-to-r from-sky-500 to-emerald-400" />
              </div>

              <div class="mt-4 space-y-2 rounded-xl bg-[#050814] p-3.5 font-mono text-xs leading-relaxed text-slate-300">
                <div class="text-sky-400">## 成员印象与偏好</div>
                <div>- 爸爸：偏爱硬科幻与纪录片，客厅电视默认 4K 原盘优先</div>
                <div>- 妈妈：习惯在群里发语音点片，不喜欢恐怖惊悚题材</div>
                <div class="text-sky-400 pt-1">## 群聊背景与有效约定</div>
                <div class="rounded bg-amber-500/12 px-2 py-1 text-amber-200">
                  - [锁定] 每周五 18:00 自动检查家庭影音库追剧进度并提醒选片
                </div>
                <div class="text-sky-400 pt-1">## 持续跟进事项</div>
                <div>- 已订阅《星际远航》（2026），下载刮削完成后自动通知全群</div>
              </div>
            </div>

            <div class="grid gap-2.5 sm:grid-cols-2 text-xs">
              <div class="flex items-center gap-2 rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-2.5 text-emerald-200">
                <CheckCircle2 class="h-4 w-4 shrink-0 text-emerald-400" />
                <span>玩梗起哄自动拦截 · 未污染长期记忆</span>
              </div>
              <div class="flex items-center gap-2 rounded-xl border border-sky-500/25 bg-sky-500/10 px-3.5 py-2.5 text-sky-200">
                <ShieldCheck class="h-4 w-4 shrink-0 text-sky-400" />
                <span>跨群物理隔离 · 版本 Diff 一键回滚</span>
              </div>
            </div>
          </div>

          <!-- SLIDE 4: PERMISSIONS PREVIEW -->
          <div v-else class="space-y-3.5">
            <div class="flex items-center justify-between text-xs">
              <span class="font-semibold text-white">多维度三色风险授权预览</span>
              <span class="text-slate-400">绿=只读 · 黄=写入 · 红=高危</span>
            </div>
            <div
              v-for="row in [
                { scope: '默认基线规则', mp: [1, 0, 0], ha: [1, 0, 0], pb: [1, 1, 0] },
                { scope: '幸福小窝（家庭群）', mp: [1, 1, 0], ha: [1, 1, 0], pb: [1, 1, 0] },
                { scope: '管理员私聊', mp: [1, 1, 1], ha: [1, 1, 0], pb: [1, 1, 1] },
              ]"
              :key="row.scope"
              class="grid grid-cols-4 items-center gap-3 rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3 text-xs"
            >
              <div class="font-semibold text-white">{{ row.scope }}</div>
              <div class="flex items-center gap-1.5">
                <span class="text-slate-400">MP</span>
                <span class="inline-flex gap-0.5 rounded bg-white/10 p-0.5">
                  <span class="h-3 w-3 rounded-sm" :class="row.mp[0] ? 'bg-emerald-500' : 'bg-white/10'" />
                  <span class="h-3 w-3 rounded-sm" :class="row.mp[1] ? 'bg-amber-500' : 'bg-white/10'" />
                  <span class="h-3 w-3 rounded-sm" :class="row.mp[2] ? 'bg-rose-500' : 'bg-white/10'" />
                </span>
              </div>
              <div class="flex items-center gap-1.5">
                <span class="text-slate-400">HA</span>
                <span class="inline-flex gap-0.5 rounded bg-white/10 p-0.5">
                  <span class="h-3 w-3 rounded-sm" :class="row.ha[0] ? 'bg-emerald-500' : 'bg-white/10'" />
                  <span class="h-3 w-3 rounded-sm" :class="row.ha[1] ? 'bg-amber-500' : 'bg-white/10'" />
                  <span class="h-3 w-3 rounded-sm" :class="row.ha[2] ? 'bg-rose-500' : 'bg-white/10'" />
                </span>
              </div>
              <div class="flex items-center gap-1.5">
                <span class="text-slate-400">PB</span>
                <span class="inline-flex gap-0.5 rounded bg-white/10 p-0.5">
                  <span class="h-3 w-3 rounded-sm" :class="row.pb[0] ? 'bg-emerald-500' : 'bg-white/10'" />
                  <span class="h-3 w-3 rounded-sm" :class="row.pb[1] ? 'bg-amber-500' : 'bg-white/10'" />
                  <span class="h-3 w-3 rounded-sm" :class="row.pb[2] ? 'bg-rose-500' : 'bg-white/10'" />
                </span>
              </div>
            </div>
            <div class="rounded-2xl border border-emerald-500/20 bg-emerald-500/8 p-3.5 text-xs text-emerald-200">
              代码层在向大模型发送 tool schema 前直接物理剔除未授权工具，调用前后再做两次数据库实时鉴权——家庭群绝不可能误删 NAS 里的影片。
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom Caption Bar (MoviePilot style!) -->
      <div
        class="grid items-center gap-4 border-t border-white/10 bg-[#0b1124]/95 px-5 py-4 sm:px-6 lg:grid-cols-12"
      >
        <div class="lg:col-span-6">
          <div class="flex items-center gap-2.5">
            <span
              class="rounded-md bg-sky-500/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-sky-300"
            >
              {{ currentSlide.badge }}
            </span>
          </div>
          <div class="mt-1.5 text-base font-bold text-white">
            {{ currentSlide.title }}
          </div>
          <p class="mt-0.5 text-xs text-slate-400">
            {{ currentSlide.subtitle }}
          </p>
        </div>

        <div class="grid grid-cols-2 gap-2 text-xs text-slate-300 lg:col-span-6">
          <div
            v-for="b in currentSlide.bullets"
            :key="b"
            class="flex items-center gap-1.5 rounded-xl border border-white/8 bg-white/[0.03] px-3 py-1.5"
          >
            <span class="h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
            <span class="truncate">{{ b }}</span>
          </div>
        </div>
      </div>

      <!-- Carousel Auto-Play Progress Line -->
      <div class="h-0.5 w-full bg-white/5">
        <div
          :key="`${activeIndex}-${paused}`"
          class="h-full bg-gradient-to-r from-[#0A84FF] via-sky-400 to-emerald-400"
          :class="{ 'bp-carousel-progress': !paused }"
          :style="paused ? { width: '100%', opacity: 0.3 } : undefined"
        />
      </div>
    </div>
  </div>
</template>
