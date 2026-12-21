<script setup lang="ts">
import { ref } from "vue";
import { withBase } from "vitepress";
import {
  ArrowRight,
  BookOpen,
  Check,
  Copy,
  Database,
  Film,
  Home,
  MessageCircle,
  Server,
  Sparkles,
  Users,
  X,
} from "lucide-vue-next";
import { useScrollReveal } from "../composables/useScrollReveal";
import ArchitectureAndCharts from "./ArchitectureAndCharts.vue";
import DashboardCarousel from "./DashboardCarousel.vue";
import PermissionMatrixPreview from "./PermissionMatrixPreview.vue";
import ScenarioShowcase from "./ScenarioShowcase.vue";

const { scrollProgress } = useScrollReveal(".bp-home-root");

const copied = ref(false);
const quickstartSnippet = `git clone https://github.com/shigella520/BubblePilot.git
cd BubblePilot
cp .env.example .env
# 填入 BlueBubbles 地址、两套密码哈希与独立 Secret
docker compose up -d --build`;

async function copyQuickstart() {
  try {
    await navigator.clipboard.writeText(quickstartSnippet);
    copied.value = true;
    setTimeout(() => {
      copied.value = false;
    }, 1800);
  } catch {
    copied.value = false;
  }
}

const fivePillars = [
  {
    icon: MessageCircle,
    accent: "from-sky-500/25 to-blue-600/10 text-sky-400",
    tag: "ZERO FRICTION",
    title: "原生 iMessage 入口，屋企人一齐用",
    desc: "直接长在 iPhone、iPad、Mac 的「信息」里。不用教长辈装新 App、注册账号或切换平台，拉进家庭群发文字、语音、图片就能一起用。",
    span: "lg:col-span-7",
  },
  {
    icon: Sparkles,
    accent: "from-emerald-500/25 to-teal-500/10 text-emerald-400",
    tag: "EFFORTLESS",
    title: "简单易用，零指令门槛",
    desc: "像跟身边人聊天一样自然提问、留语音、发图片或设提醒。首次部署还提供 Codex 辅助配置模板，10 分钟即可上线运转。",
    span: "lg:col-span-5",
  },
  {
    icon: Home,
    accent: "from-amber-500/25 to-orange-500/10 text-amber-400",
    tag: "SMART HOME",
    title: "直连局域网智能家居",
    desc: "内置 Home Assistant 薄封装 MCP 适配器，随时查询温湿度与家电开关状态，敏感设备写入黑名单物理隔离。",
    span: "lg:col-span-4",
  },
  {
    icon: Film,
    accent: "from-violet-500/25 to-purple-500/10 text-violet-400",
    tag: "PRIVATE MEDIA",
    title: "个人 / 私人影音库管家",
    desc: "原生接入 MoviePilot 与 Jellyfin：一句话搜片查库、自动订阅新片、每周提醒追剧进度，管理员私聊可安全清盘。",
    span: "lg:col-span-4",
  },
  {
    icon: Server,
    accent: "from-cyan-500/25 to-sky-500/10 text-cyan-400",
    tag: "LOCAL-FIRST",
    title: "彻底的「本地私有部署」",
    desc: "Docker Compose 跑在自家 NAS，PostgreSQL 是所有消息、记忆、凭据与审计记录的唯一权威来源，绝不交由大厂托管。",
    span: "lg:col-span-4",
  },
];

const comparisonRows = [
  {
    dimension: "使用入口与家人上手",
    cloud: "每位家人都要单独装 App、注册账号、重新学操作",
    bp: "原生 iMessage 入口，苹果全家桶打开「信息」拉群即用",
  },
  {
    dimension: "数据与隐私归属",
    cloud: "家庭对话、照片、生活习惯全部上传第三方云端",
    bp: "100% 本地 NAS / PostgreSQL 私有部署，日志默认脱敏",
  },
  {
    dimension: "局域网设备与私人片库",
    cloud: "隔绝在内网之外，碰不到家里的智能家居与 NAS 片库",
    bp: "内网直连 Home Assistant、MoviePilot、Jellyfin 与隔离沙箱",
  },
  {
    dimension: "多人共用权限安全",
    cloud: "多人场景难隔离，大多只能靠提示词软提醒",
    bp: "工作流 × 聊天 × 读/写/高危三级代码级硬拦截 + 实时复检",
  },
  {
    dimension: "模型路由与长期成本",
    cloud: "绑定单一厂商与封闭订阅，限流宕机只能干等",
    bp: "自由接入多路 OpenAI 兼容服务，故障自动降级 + 92% 缓存命中",
  },
  {
    dimension: "记忆与过程可解释性",
    cloud: "黑盒记忆难审计、难回滚，出错看不见原因",
    bp: "透明 Markdown 记忆可编辑/锁定/一键回滚，全链路轨迹可查",
  },
];
</script>

<template>
  <div class="bp-home-root relative overflow-hidden">
    <!-- Top Reading Scroll Progress Bar -->
    <div
      class="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-transparent"
    >
      <div
        class="h-full bg-gradient-to-r from-[#0A84FF] via-sky-400 to-emerald-400 transition-[width] duration-75"
        :style="{ width: `${Math.round(scrollProgress * 100)}%` }"
      />
    </div>

    <!-- Ambient Spotlight & Dot Grid -->
    <div class="bp-hero-aurora pointer-events-none absolute inset-x-0 top-0 h-[820px]" />
    <div class="bp-dot-grid pointer-events-none absolute inset-x-0 top-0 h-[680px]" />

    <!-- ============================================================
         1. CINEMA CENTERED HERO + INTERACTIVE DASHBOARD CAROUSEL
         ============================================================ -->
    <section class="relative mx-auto max-w-6xl px-5 pt-16 pb-20 sm:px-6 sm:pt-24 sm:pb-28">
      <div class="mx-auto max-w-4xl text-center">
        <div
          class="inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-3.5 py-1.5 text-center text-xs font-semibold text-sky-600 backdrop-blur dark:text-sky-300"
        >
          <span class="rounded-full bg-[#0A84FF] px-2 py-0.5 text-[10px] font-bold text-white">
            本地私有部署
          </span>
          <span>原生 iMessage 入口 · 智能家居 · 私人影音库 · 代码级硬权限</span>
        </div>

        <h1 class="bp-hero-h1 mt-7 text-slate-900 dark:text-white">
          把真正属于全家的私人 AI
          <br />
          <span
            class="bg-gradient-to-r from-[#0A84FF] via-sky-400 to-emerald-400 bg-clip-text text-transparent"
          >
            直接装进 iMessage
          </span>
        </h1>

        <p class="bp-lead mx-auto mt-6 max-w-2xl">
          不用教家人装新 App。拉进苹果「信息」家庭群，就能用自然语言查控
          <strong>Home Assistant 智能家居</strong>、订阅
          <strong>MoviePilot / Jellyfin 私人影音库</strong>、生成每日语音电台日报——所有消息、记忆与凭据 100% 留在你自己的 NAS。
        </p>

        <div class="mt-9 flex flex-wrap items-center justify-center gap-3.5">
          <a :href="withBase('/guide/quickstart')" class="bp-btn-primary">
            <span>10 分钟 Docker 部署</span>
            <ArrowRight class="h-4 w-4" />
          </a>
          <a href="#scenarios" class="bp-btn-secondary">
            <MessageCircle class="h-4 w-4 text-[#0A84FF]" />
            <span>体验 iMessage 场景演示</span>
          </a>
          <a :href="withBase('/guide/')" class="bp-btn-secondary">
            <BookOpen class="h-4 w-4" />
            <span>阅读文档</span>
          </a>
        </div>

        <div
          class="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-500 dark:text-slate-400"
        >
          <span class="inline-flex items-center gap-1.5">
            <Check class="h-3.5 w-3.5 text-emerald-500" />MIT 开源自托管
          </span>
          <span class="inline-flex items-center gap-1.5">
            <Check class="h-3.5 w-3.5 text-emerald-500" />Docker Compose + PostgreSQL 16
          </span>
          <span class="inline-flex items-center gap-1.5">
            <Check class="h-3.5 w-3.5 text-emerald-500" />多模型路由与故障自动降级
          </span>
        </div>
      </div>

      <!-- Hero Centerpiece: Interactive Showcase Carousel -->
      <div class="bp-reveal mt-14 sm:mt-16">
        <DashboardCarousel />
      </div>
    </section>

    <!-- ============================================================
         2. FIVE CORE PILLARS (BENTO GRID WITH STAGGERED REVEAL)
         ============================================================ -->
    <section
      id="why-bubblepilot"
      class="relative mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-24"
    >
      <div class="bp-reveal mx-auto max-w-3xl text-center">
        <div
          class="inline-flex items-center gap-2 rounded-full bg-sky-500/12 px-3.5 py-1 text-xs font-semibold text-sky-600 dark:text-sky-300"
        >
          <Users class="h-3.5 w-3.5" />
          <span>WHY BUBBLEPILOT</span>
        </div>
        <h2 class="bp-section-h2 mt-4 text-slate-900 dark:text-white">
          不做又一个独立 App，而是把 AI 融进家人的日常
        </h2>
        <p class="bp-lead mt-3">
          围绕「简单易用、全家共享、直连家庭内网与彻底本地私有」五大原则设计。
        </p>
      </div>

      <div class="mt-12 grid gap-5 lg:grid-cols-12">
        <div
          v-for="(item, idx) in fivePillars"
          :key="item.title"
          class="bp-reveal bp-card bp-card-interactive rounded-3xl p-6 sm:p-7"
          :class="item.span"
          :data-delay="idx * 75"
        >
          <div class="flex items-center justify-between">
            <div
              class="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br"
              :class="item.accent"
            >
              <component :is="item.icon" class="h-5 w-5" />
            </div>
            <span
              class="font-mono text-[10px] font-bold tracking-widest text-slate-400 dark:text-slate-500"
            >
              {{ item.tag }}
            </span>
          </div>
          <h3 class="bp-card-h3 mt-5 text-slate-900 dark:text-white">
            {{ item.title }}
          </h3>
          <p class="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {{ item.desc }}
          </p>
        </div>
      </div>
    </section>

    <!-- ============================================================
         3. AUTHENTIC iOS iMESSAGE SCENARIO SHOWCASE (CAROUSEL)
         ============================================================ -->
    <section
      id="scenarios"
      class="relative mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-24"
    >
      <div class="bp-reveal mx-auto mb-12 max-w-3xl text-center">
        <div
          class="inline-flex items-center gap-2 rounded-full bg-emerald-500/12 px-3.5 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-300"
        >
          <MessageCircle class="h-3.5 w-3.5" />
          <span>REAL SCENARIOS · iMESSAGE UI</span>
        </div>
        <h2 class="bp-section-h2 mt-4 text-slate-900 dark:text-white">
          打开 iMessage，看看全家人每天怎么用
        </h2>
        <p class="bp-lead mt-3">
          5 个源自真实自托管 NAS 实例的高频场景（隐私已全量虚构脱敏）——桌面端随页面滚动自动联动切换，手机端支持左右丝滑滑动，绝不跳动。
        </p>
      </div>

      <div class="bp-reveal">
        <ScenarioShowcase />
      </div>
    </section>

    <!-- ============================================================
         4. 5-STEP AUTOMATION + ARCHITECTURE TOPOLOGY + DATA CHARTS
         ============================================================ -->
    <section class="relative mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-24">
      <div class="bp-reveal mx-auto mb-12 max-w-3xl text-center">
        <div
          class="inline-flex items-center gap-2 rounded-full bg-indigo-500/12 px-3.5 py-1 text-xs font-semibold text-indigo-600 dark:text-indigo-300"
        >
          <Database class="h-3.5 w-3.5" />
          <span>END-TO-END ARCHITECTURE &amp; METRICS</span>
        </div>
        <h2 class="bp-section-h2 mt-4 text-slate-900 dark:text-white">
          五步闭环，让消息、记忆与内网服务有序协同
        </h2>
        <p class="bp-lead mt-3">
          用可观测的数据指标与清晰的本地拓扑，证明私有化部署同样既快又稳。
        </p>
      </div>

      <ArchitectureAndCharts />
    </section>

    <!-- ============================================================
         5. INTERACTIVE TRI-COLOR HARD PERMISSION MATRIX
         ============================================================ -->
    <section
      id="permissions"
      class="relative mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-24"
    >
      <div class="bp-reveal">
        <PermissionMatrixPreview />
      </div>
    </section>

    <!-- ============================================================
         6. COMPARISON TABLE: BUBBLEPILOT vs BIG-TECH CLOUD AGENTS
         ============================================================ -->
    <section class="relative mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-20">
      <div class="bp-reveal bp-card overflow-hidden rounded-3xl p-6 sm:p-8">
        <div class="max-w-2xl">
          <div
            class="inline-flex items-center gap-2 rounded-full bg-violet-500/12 px-3 py-1 text-xs font-semibold text-violet-600 dark:text-violet-300"
          >
            <span>VS CLOUD AGENTS</span>
          </div>
          <h2 class="bp-section-h2 mt-3 !text-2xl sm:!text-3xl text-slate-900 dark:text-white">
            BubblePilot 与大厂云端 Agent 的本质区别
          </h2>
          <p class="mt-2 text-sm text-slate-600 dark:text-slate-300">
            大厂 Agent 解决的是“个人在云端问问题”，BubblePilot 解决的是“全家人安全地把 AI 接入真实生活与自家 NAS”。
          </p>
        </div>

        <div class="mt-6 overflow-x-auto">
          <table class="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr
                class="border-b border-slate-200/80 text-xs uppercase tracking-wider text-slate-500 dark:border-white/10 dark:text-slate-400"
              >
                <th class="w-1/5 py-3 pr-4 font-semibold">对比维度</th>
                <th class="w-2/5 px-4 py-3 font-semibold">大厂云端 Agent（独立 App）</th>
                <th class="w-2/5 py-3 pl-4 font-semibold text-sky-600 dark:text-sky-400">
                  BubblePilot（本地私有部署）
                </th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-200/60 dark:divide-white/[0.07]">
              <tr v-for="row in comparisonRows" :key="row.dimension">
                <td class="py-4 pr-4 font-semibold text-slate-900 dark:text-white">
                  {{ row.dimension }}
                </td>
                <td class="px-4 py-4 text-slate-500 dark:text-slate-400">
                  <div class="flex items-start gap-2">
                    <X class="mt-0.5 h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500" />
                    <span>{{ row.cloud }}</span>
                  </div>
                </td>
                <td class="py-4 pl-4 font-medium text-slate-800 dark:text-slate-100">
                  <div class="flex items-start gap-2">
                    <Check class="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    <span>{{ row.bp }}</span>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- ============================================================
         7. QUICKSTART DEPLOY CTA
         ============================================================ -->
    <section class="relative mx-auto max-w-5xl px-5 pt-10 pb-24 sm:px-6">
      <div
        class="bp-reveal bp-card overflow-hidden rounded-3xl border-sky-400/25 p-7 sm:p-10"
      >
        <div class="grid items-center gap-8 lg:grid-cols-12">
          <div class="lg:col-span-5">
            <h2 class="bp-section-h2 !text-2xl sm:!text-3xl text-slate-900 dark:text-white">
              10 分钟部署你的私人家庭 AI
            </h2>
            <p class="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              只需要一台能运行 BlueBubbles 的 Mac 与安装了 Docker Compose 的 NAS / Linux 服务器，按文档即可跑通完整闭环（内置 Codex 一键部署模板）。
            </p>
            <div class="mt-6 flex flex-wrap gap-3">
              <a :href="withBase('/guide/quickstart')" class="bp-btn-primary !py-2.5 !px-5">
                <span>完整部署指南</span>
                <ArrowRight class="h-4 w-4" />
              </a>
              <a
                :href="withBase('/guide/smart-home-and-media')"
                class="bp-btn-secondary !py-2.5 !px-5"
              >
                <span>家居与影音库教程</span>
              </a>
            </div>
          </div>

          <div class="lg:col-span-7">
            <div
              class="overflow-hidden rounded-2xl border border-slate-800 bg-[#060914] text-slate-100 shadow-2xl"
            >
              <div
                class="flex items-center justify-between border-b border-white/10 px-4 py-2.5 text-xs text-slate-400"
              >
                <span class="font-mono">Docker Compose 快速启动</span>
                <button
                  type="button"
                  class="inline-flex cursor-pointer items-center gap-1.5 rounded-md !px-2.5 !py-1 text-xs text-slate-300 transition hover:bg-white/10 hover:text-white"
                  @click="copyQuickstart"
                >
                  <Check v-if="copied" class="h-3.5 w-3.5 text-emerald-400" />
                  <Copy v-else class="h-3.5 w-3.5" />
                  <span>{{ copied ? "已复制" : "复制" }}</span>
                </button>
              </div>
              <pre
                class="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-sky-100"
              ><code>{{ quickstartSnippet }}</code></pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
