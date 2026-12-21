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
    title: "在熟悉的「信息」里用 AI",
    desc: "拉小泡进家庭群，家人就能在 iPhone、iPad 或 Mac 上直接发消息，无需另装应用。",
    span: "lg:col-span-7",
  },
  {
    icon: Sparkles,
    accent: "from-emerald-500/25 to-teal-500/10 text-emerald-400",
    tag: "EFFORTLESS",
    title: "文字、语音、图片都能问",
    desc: "说出想看的电影，或发一张徒步路线图。小泡能转写语音、读图，再调用相应的工具。",
    span: "lg:col-span-5",
  },
  {
    icon: Home,
    accent: "from-amber-500/25 to-orange-500/10 text-amber-400",
    tag: "SMART HOME",
    title: "随时了解家中情况",
    desc: "通过 Home Assistant 查询家电状态和温湿度变化。你可以提前过滤门锁、摄像头等敏感设备。",
    span: "lg:col-span-4",
  },
  {
    icon: Film,
    accent: "from-violet-500/25 to-purple-500/10 text-violet-400",
    tag: "PRIVATE MEDIA",
    title: "管理家庭影音库",
    desc: "让 MoviePilot 查片、订阅电影，周五再把新入库的片单发到群里，大家一起挑。",
    span: "lg:col-span-4",
  },
  {
    icon: Server,
    accent: "from-cyan-500/25 to-sky-500/10 text-cyan-400",
    tag: "LOCAL-FIRST",
    title: "在自己的服务器上部署",
    desc: "用 Docker Compose 在 NAS 上运行，聊天归档、角色记忆和执行记录保存在自己的数据库里。",
    span: "lg:col-span-4",
  },
];

const comparisonRows = [
  { dimension: "使用入口", cloud: "通常在服务商的应用或网页中使用", bp: "在 iMessage 单聊或群聊里发文字、语音和图片" },
  { dimension: "数据存储", cloud: "由服务商管理，保留期限取决于产品设置", bp: "在自己的 PostgreSQL 中管理归档，按需连接外部模型" },
  { dimension: "家庭服务", cloud: "取决于服务商提供的连接器和网络条件", bp: "在家庭网络中连接 Home Assistant、MoviePilot 等服务" },
  { dimension: "多人共用", cloud: "通常按账号或团队授予权限", bp: "按工作流和聊天分别授权读取、写入和高危操作" },
  { dimension: "运行维护", cloud: "由服务商负责升级和日常维护", bp: "自己选择模型和插件，也负责服务器升级、备份和访问控制" },
];
</script>

<template>
  <div class="bp-home-root relative">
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
    <section class="relative mx-auto max-w-6xl px-5 pt-16 pb-20 sm:px-6 sm:pt-20 sm:pb-16">
      <div class="mx-auto max-w-4xl text-center">
        <div
          class="inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-3.5 py-1.5 text-center text-xs font-semibold text-sky-600 backdrop-blur dark:text-sky-300"
        >
          <span class="h-2 w-2 rounded-full bg-emerald-500"></span>
          开源自托管 · 适用于 iMessage
        </div>

        <h1 class="bp-hero-h1 mt-7 text-slate-900 dark:text-white">
          把全家的 AI 助手
          <br />
          <span
            class="bg-gradient-to-r from-[#0A84FF] via-sky-400 to-emerald-400 bg-clip-text text-transparent"
          >
            装进 iMessage
          </span>
        </h1>

        <p class="bp-lead mx-auto mt-6 max-w-2xl">
          一句语音订电影，一张图片规划徒步，错过的群聊还能听日报。<br class="hidden sm:block" />
          BubblePilot 连接家里的设备和片库，能查什么、能做什么，由你决定。
        </p>

        <div class="bp-hero-actions mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <a :href="withBase('/guide/quickstart')" class="bp-btn-primary">
            <span>快速部署</span>
            <ArrowRight class="h-4 w-4" />
          </a>
          <a href="#scenarios" class="bp-btn-secondary">
            <MessageCircle class="h-4 w-4 text-[#0A84FF]" />
            <span>看场景演示</span>
          </a>
          <a :href="withBase('/guide/')" class="bp-btn-secondary !hidden sm:!inline-flex">
            <BookOpen class="h-4 w-4" />
            <span>阅读文档</span>
          </a>
        </div>

        <div
          class="mt-7 hidden flex-wrap items-center justify-center gap-x-6 sm:flex gap-y-2 text-xs text-slate-500 dark:text-slate-400"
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
      class="relative mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16"
    >
      <div class="bp-reveal mx-auto max-w-3xl text-center">
        <div
          class="inline-flex items-center gap-2 rounded-full bg-sky-500/12 px-3.5 py-1 text-xs font-semibold text-sky-600 dark:text-sky-300"
        >
          <Users class="h-3.5 w-3.5" />
          <span>WHY BUBBLEPILOT</span>
        </div>
        <h2 class="bp-section-h2 mt-4 text-slate-900 dark:text-white">
          全家共用，一个聊天入口
        </h2>
        <p class="bp-lead mt-3">
          家人在群里说出需求，你在后台选择连接的服务和每个群的权限。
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
      class="relative mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16"
    >
      <div class="bp-reveal mx-auto mb-6 max-w-3xl text-center">
        <div
          class="inline-flex items-center gap-2 rounded-full bg-emerald-500/12 px-3.5 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-300"
        >
          <MessageCircle class="h-3.5 w-3.5" />
          <span>iMessage 场景演示</span>
        </div>
        <h2 class="bp-section-h2 mt-4 text-slate-900 dark:text-white">
          看看小泡在群里怎么帮忙
        </h2>
        <p class="bp-lead mt-3">
          <span class="scene-hint">向下滚动</span><span class="swipe-hint">左右滑动</span>或点选标签，看看每段示例对话背后发生了什么。
        </p>
      </div>

      <ScenarioShowcase />
    </section>

    <!-- ============================================================
         4. 5-STEP AUTOMATION + ARCHITECTURE TOPOLOGY + DATA CHARTS
         ============================================================ -->
    <section class="relative mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16">
      <div class="bp-reveal mx-auto mb-12 max-w-3xl text-center">
        <div
          class="inline-flex items-center gap-2 rounded-full bg-indigo-500/12 px-3.5 py-1 text-xs font-semibold text-indigo-600 dark:text-indigo-300"
        >
          <Database class="h-3.5 w-3.5" />
          <span>END-TO-END ARCHITECTURE &amp; METRICS</span>
        </div>
        <h2 class="bp-section-h2 mt-4 text-slate-900 dark:text-white">
          一条消息怎样变成回复
        </h2>
        <p class="bp-lead mt-3">
          从收到消息到发回结果，五个步骤都能追踪。下方图表使用模拟数据。
        </p>
      </div>

      <ArchitectureAndCharts />
    </section>

    <!-- ============================================================
         5. INTERACTIVE TRI-COLOR HARD PERMISSION MATRIX
         ============================================================ -->
    <section
      id="permissions"
      class="relative mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16"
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
            自托管需要考虑什么？
          </h2>
          <p class="mt-2 text-sm text-slate-600 dark:text-slate-300">
            自托管让你自己决定服务和数据的存放位置。使用外部模型时，请先确认哪些消息和附件会发送给服务商。
          </p>
        </div>

        <div class="mt-6 overflow-x-auto">
          <table class="bp-comparison w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr
                class="border-b border-slate-200/80 text-xs uppercase tracking-wider text-slate-500 dark:border-white/10 dark:text-slate-400"
              >
                <th class="w-1/5 py-3 pr-4 font-semibold">对比维度</th>
                <th class="w-2/5 px-4 py-3 font-semibold">常见云端助手</th>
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
              部署你的家庭 AI 助手
            </h2>
            <p class="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              准备好运行 BlueBubbles 的 Mac，以及安装了 Docker Compose 的 NAS 或 Linux 服务器。部署指南包含可复制给 AI 助手的配置提示词。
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
