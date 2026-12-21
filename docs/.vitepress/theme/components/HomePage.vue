<script setup lang="ts">
import { ref } from "vue";
import { withBase } from "vitepress";
import {
  ArrowRight,
  BookOpen,
  Brain,
  Check,
  Copy,
  Database,
  Film,
  GitBranch,
  Home,
  KeyRound,
  MessageCircle,
  Server,
  ShieldCheck,
  Sparkles,
  Users,
  Workflow,
  X,
} from "lucide-vue-next";
import PermissionMatrixPreview from "./PermissionMatrixPreview.vue";
import ScenarioShowcase from "./ScenarioShowcase.vue";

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
    accent: "from-sky-500/20 to-blue-600/5 text-sky-500 dark:text-sky-400",
    title: "原生 iMessage 入口，屋企人一齐用",
    desc: "直接长在 iPhone、iPad、Mac 的「信息」里。不用教长辈装新 App、注册账号或切换平台，拉进家庭群发文字、语音、图片就能一起用。",
    span: "lg:col-span-7",
  },
  {
    icon: Sparkles,
    accent: "from-emerald-500/20 to-teal-500/5 text-emerald-500 dark:text-emerald-400",
    title: "简单易用，零指令门槛",
    desc: "像跟身边人聊天一样自然提问、发图、留语音或设提醒。后台管理台清晰直观，首次部署还提供 Codex 一键辅助模板。",
    span: "lg:col-span-5",
  },
  {
    icon: Home,
    accent: "from-amber-500/20 to-orange-500/5 text-amber-500 dark:text-amber-400",
    title: "直连局域网智能家居",
    desc: "内置 Home Assistant 薄封装 MCP 适配器，随时查询温湿度与家电状态、按权限控制灯光空调，敏感设备黑名单硬隔离。",
    span: "lg:col-span-4",
  },
  {
    icon: Film,
    accent: "from-violet-500/20 to-purple-500/5 text-violet-500 dark:text-violet-400",
    title: "个人 / 私人影音库管家",
    desc: "原生接入 MoviePilot 与 Jellyfin：一句话搜片查库、自动订阅新片、每周提醒家庭影院追剧进度，管理员私聊可安全清理已看影片。",
    span: "lg:col-span-4",
  },
  {
    icon: Server,
    accent: "from-cyan-500/20 to-sky-500/5 text-cyan-500 dark:text-cyan-400",
    title: "彻底的「本地私有部署」",
    desc: "Docker Compose 跑在自家 NAS 或服务器，PostgreSQL 是所有消息、记忆、凭据与审计记录的唯一权威来源，拒绝黑盒云端托管。",
    span: "lg:col-span-4",
  },
];

const comparisonRows = [
  {
    dimension: "使用入口与家人上手",
    cloud: "每位家人都要单独下载 App、注册登录、重新学操作",
    bp: "原生 iMessage 入口，苹果全家桶打开「信息」拉群就能一起用",
  },
  {
    dimension: "数据与隐私归属",
    cloud: "家庭对话、图片、个人习惯全部上传第三方云端",
    bp: "100% 本地 NAS / PostgreSQL 私有部署，日志默认脱敏",
  },
  {
    dimension: "局域网设备与私人片库",
    cloud: "隔绝在内网之外，无法直连智能家居与 NAS 影音库",
    bp: "内网直连 Home Assistant、MoviePilot、Jellyfin 与隔离代码沙箱",
  },
  {
    dimension: "多人共用权限安全",
    cloud: "多人场景难隔离，大多只能靠提示词软提醒",
    bp: "工作流 × 聊天 × 读/写/高危三级代码级硬拦截 + 实时复检",
  },
  {
    dimension: "模型路由与长期成本",
    cloud: "绑定单一厂商与封闭订阅，宕机或限流只能干等",
    bp: "自由接入任意 OpenAI 兼容服务，支持多路由故障自动降级与缓存优化",
  },
  {
    dimension: "记忆与过程可解释性",
    cloud: "黑盒记忆难审计、难回滚，失败不知道卡在哪一步",
    bp: "结构化 Markdown 记忆可编辑/锁定/一键回滚，全链路节点轨迹可查",
  },
];

const techCards = [
  {
    icon: Workflow,
    title: "可视化工作流与可解释轨迹",
    desc: "基于 Vue Flow 编排上下文读取、语音转写、AI Agent 与出站回复节点；每次执行严格幂等，支持后台异步重试与完整节点诊断。",
  },
  {
    icon: Brain,
    title: "角色结构化记忆与闲置反思",
    desc: "区分全局自我认知与单聊长期记忆，前缀注入保持高 Prompt Cache 命中率；自带防玩梗污染、防跨群泄露与 85% 软目标压缩护栏。",
  },
  {
    icon: GitBranch,
    title: "多模型路由与故障自动降级",
    desc: "按聊天回复、反思整理、语音转写、图片摘要独立配置模型路由；遇到限流、超时或鉴权异常自动切换备用 Provider。",
  },
  {
    icon: KeyRound,
    title: "双密码安全边界与全审计",
    desc: "登录密码与敏感操作二次密码物理分离，所有凭据加密落库；导出、删数据、改授权与修改记忆正文全部写入审计日志。",
  },
];
</script>

<template>
  <div class="bp-home-root relative overflow-hidden">
    <!-- Ambient Hero Glow & Grid -->
    <div class="bp-hero-glow pointer-events-none absolute inset-x-0 top-0 h-[720px]" />
    <div class="bp-grid-bg pointer-events-none absolute inset-x-0 top-0 h-[640px]" />

    <!-- 1. HERO SECTION -->
    <section class="relative mx-auto max-w-6xl px-6 pt-16 pb-20 sm:pt-24 sm:pb-28">
      <div class="grid items-center gap-12 lg:grid-cols-12">
        <div class="lg:col-span-6">
          <div
            class="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-3.5 py-1.5 text-xs font-semibold text-sky-600 dark:text-sky-300"
          >
            <span class="h-2 w-2 rounded-full bg-emerald-400" />
            <span>自托管 · 本地私有部署 · 原生 iMessage 入口</span>
          </div>

          <h1
            class="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[54px] lg:leading-[1.12] dark:text-white"
          >
            把真正属于全家的私人 AI，
            <span
              class="bg-gradient-to-r from-[#0A84FF] via-sky-400 to-emerald-400 bg-clip-text text-transparent"
            >
              装进 iMessage。
            </span>
          </h1>

          <p
            class="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300"
          >
            <strong>BubblePilot</strong> 是面向 BlueBubbles 的自托管消息自动化与 AI Agent
            平台。不用给家人装新 App，在苹果「信息」里就能一起查控智能家居、订阅私人影音库、设全家提醒；所有聊天归档与记忆 100% 留在你自己的 NAS。
          </p>

          <div class="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              :href="withBase('/guide/quickstart')"
              class="inline-flex items-center gap-2 rounded-full bg-[#0A84FF] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 transition hover:bg-sky-500"
            >
              <span>10 分钟 Docker 部署</span>
              <ArrowRight class="h-4 w-4" />
            </a>
            <a
              :href="withBase('/guide/')"
              class="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white/80 px-6 py-3 text-sm font-semibold text-slate-800 transition hover:border-sky-400 hover:text-sky-600 dark:border-white/15 dark:bg-white/[0.04] dark:text-white dark:hover:border-sky-400/60"
            >
              <BookOpen class="h-4 w-4" />
              <span>阅读使用文档</span>
            </a>
            <a
              href="https://github.com/shigella520/BubblePilot"
              target="_blank"
              rel="noreferrer"
              class="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-medium text-slate-600 transition hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
            >
              <span>GitHub 开源仓库 →</span>
            </a>
          </div>

          <div
            class="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-500 dark:text-slate-400"
          >
            <span class="inline-flex items-center gap-1.5">
              <Check class="h-3.5 w-3.5 text-emerald-500" />MIT 开源协议
            </span>
            <span class="inline-flex items-center gap-1.5">
              <Check class="h-3.5 w-3.5 text-emerald-500" />Docker Compose + PostgreSQL 16
            </span>
            <span class="inline-flex items-center gap-1.5">
              <Check class="h-3.5 w-3.5 text-emerald-500" />代码级 MCP 硬权限
            </span>
          </div>
        </div>

        <!-- Right: Hero Live Preview Card -->
        <div class="lg:col-span-6">
          <div class="bp-glass relative rounded-3xl p-5 shadow-2xl shadow-sky-950/20 sm:p-6">
            <div class="flex items-center justify-between border-b border-slate-200/70 pb-4 dark:border-white/10">
              <div class="flex items-center gap-3">
                <img
                  :src="withBase('/bubblepilot-icon.png')"
                  alt="BubblePilot"
                  class="h-10 w-10 rounded-xl shadow-md"
                />
                <div>
                  <div class="text-sm font-bold text-slate-900 dark:text-white">
                    幸福小窝 · 家庭群
                  </div>
                  <div class="text-xs text-slate-500 dark:text-slate-400">
                    iMessage 原生群聊 · 本地 NAS 实例运行中
                  </div>
                </div>
              </div>
              <span
                class="rounded-full bg-emerald-500/15 px-2.5 py-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-300"
              >
                私有部署
              </span>
            </div>

            <div class="mt-5 space-y-3.5 text-sm">
              <div class="flex justify-end">
                <div
                  class="max-w-[85%] rounded-2xl rounded-tr-sm bg-[#0A84FF] px-4 py-2.5 text-white shadow-sm"
                >
                  周末想看《星际远航》，家里片库有吗？顺便帮我看看客厅空调关了没～
                </div>
              </div>

              <div class="flex flex-wrap gap-2 pl-1">
                <span
                  class="inline-flex items-center gap-1 rounded-lg bg-violet-500/12 px-2.5 py-1 font-mono text-[11px] text-violet-600 dark:text-violet-300"
                >
                  <Film class="h-3 w-3" /> MoviePilot · 查库 + 订阅
                </span>
                <span
                  class="inline-flex items-center gap-1 rounded-lg bg-amber-500/12 px-2.5 py-1 font-mono text-[11px] text-amber-600 dark:text-amber-300"
                >
                  <Home class="h-3 w-3" /> Home Assistant · 只读状态
                </span>
              </div>

              <div class="flex justify-start">
                <div
                  class="max-w-[90%] rounded-2xl rounded-tl-sm bg-slate-100 px-4 py-3 leading-relaxed text-slate-800 dark:bg-slate-800/90 dark:text-slate-100"
                >
                  帮你们都查好啦：<br />
                  1. <strong>私人影音库</strong>：暂时还没收录《星际远航》，已自动加入 MoviePilot 订阅队列，下好后自动同步到客厅电视。<br />
                  2. <strong>智能家居</strong>：客厅空调已关闭，当前室内 24.5°C / 湿度 56%。
                </div>
              </div>
            </div>

            <div
              class="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200/80 bg-white/60 px-3.5 py-2.5 text-xs text-slate-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-400"
            >
              <span class="inline-flex items-center gap-1.5">
                <ShieldCheck class="h-3.5 w-3.5 text-emerald-500" />
                家庭群高危删片工具物理不可见
              </span>
              <span class="font-mono text-[11px] text-sky-600 dark:text-sky-400">
                PostgreSQL · 零云端外泄
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. FIVE CORE PILLARS -->
    <section id="why-bubblepilot" class="relative mx-auto max-w-6xl px-6 py-16 sm:py-24">
      <div class="mx-auto max-w-2xl text-center">
        <div
          class="inline-flex items-center gap-2 rounded-full bg-sky-500/12 px-3 py-1 text-xs font-semibold text-sky-600 dark:text-sky-300"
        >
          <Users class="h-3.5 w-3.5" />
          <span>为什么是 BubblePilot</span>
        </div>
        <h2
          class="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white"
        >
          不做又一个聊天 App，而是把 AI 融进家人的日常
        </h2>
        <p class="mt-3 text-base text-slate-600 dark:text-slate-300">
          围绕「简单易用、全家共享、直连家庭内网与彻底本地私有」五大原则打造。
        </p>
      </div>

      <div class="mt-12 grid gap-5 lg:grid-cols-12">
        <div
          v-for="item in fivePillars"
          :key="item.title"
          class="bp-glass bp-glass-hover rounded-3xl p-6 sm:p-7"
          :class="item.span"
        >
          <div
            class="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br"
            :class="item.accent"
          >
            <component :is="item.icon" class="h-5 w-5" />
          </div>
          <h3 class="mt-4 text-lg font-bold text-slate-900 dark:text-white">
            {{ item.title }}
          </h3>
          <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {{ item.desc }}
          </p>
        </div>
      </div>
    </section>

    <!-- 3. COMPARISON TABLE: BP vs BIG-TECH CLOUD AGENTS -->
    <section class="relative mx-auto max-w-6xl px-6 py-12 sm:py-20">
      <div class="bp-glass overflow-hidden rounded-3xl p-6 sm:p-8">
        <div class="max-w-2xl">
          <div
            class="inline-flex items-center gap-2 rounded-full bg-violet-500/12 px-3 py-1 text-xs font-semibold text-violet-600 dark:text-violet-300"
          >
            <Database class="h-3.5 w-3.5" />
            <span>本质区别</span>
          </div>
          <h2
            class="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white"
          >
            BubblePilot 与大厂云端 Agent 的不同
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

    <!-- 4. INTERACTIVE REAL SCENARIOS -->
    <section id="scenarios" class="relative mx-auto max-w-6xl px-6 py-16 sm:py-24">
      <div class="mx-auto mb-10 max-w-2xl text-center">
        <div
          class="inline-flex items-center gap-2 rounded-full bg-emerald-500/12 px-3 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-300"
        >
          <MessageCircle class="h-3.5 w-3.5" />
          <span>真实高频场景 · 隐私已脱敏</span>
        </div>
        <h2
          class="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white"
        >
          看看它在家庭群与好友群里每天都在做什么
        </h2>
        <p class="mt-3 text-base text-slate-600 dark:text-slate-300">
          以下 5 个交互示例均提炼自真实自托管运行场景，并已完成全量虚构与脱敏处理。
        </p>
      </div>

      <ScenarioShowcase />
    </section>

    <!-- 5. HARD PERMISSIONS & PLUGIN ECOSYSTEM -->
    <section id="permissions" class="relative mx-auto max-w-6xl px-6 py-16 sm:py-24">
      <PermissionMatrixPreview />
    </section>

    <!-- 6. ENGINEERING DEPTH -->
    <section class="relative mx-auto max-w-6xl px-6 py-12 sm:py-20">
      <div class="mx-auto max-w-2xl text-center">
        <h2
          class="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white"
        >
          给全家人用得顺手，更经得起工程与安全审视
        </h2>
        <p class="mt-2.5 text-sm text-slate-600 sm:text-base dark:text-slate-300">
          首期模块化单体 + 进程内隔离队列，无多余中间件负担，一台普通 NAS 即可长期稳定运转。
        </p>
      </div>

      <div class="mt-10 grid gap-5 sm:grid-cols-2">
        <div
          v-for="card in techCards"
          :key="card.title"
          class="bp-glass bp-glass-hover rounded-3xl p-6"
        >
          <div
            class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/12 text-sky-600 dark:text-sky-400"
          >
            <component :is="card.icon" class="h-5 w-5" />
          </div>
          <h3 class="mt-4 text-base font-bold text-slate-900 dark:text-white">
            {{ card.title }}
          </h3>
          <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {{ card.desc }}
          </p>
        </div>
      </div>
    </section>

    <!-- 7. QUICKSTART CTA -->
    <section class="relative mx-auto max-w-5xl px-6 pt-10 pb-24">
      <div
        class="bp-glass overflow-hidden rounded-3xl border-sky-400/25 p-7 sm:p-10"
      >
        <div class="grid items-center gap-8 lg:grid-cols-12">
          <div class="lg:col-span-5">
            <h2
              class="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white"
            >
              10 分钟部署你的私人家庭 AI
            </h2>
            <p class="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              只需要一台能运行 BlueBubbles 的 Mac 与安装了 Docker Compose 的 NAS / Linux 服务器，按文档即可跑通完整闭环（也提供 Codex 辅助部署模板）。
            </p>
            <div class="mt-6 flex flex-wrap gap-3">
              <a
                :href="withBase('/guide/quickstart')"
                class="inline-flex items-center gap-2 rounded-full bg-[#0A84FF] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-sky-500"
              >
                <span>查看完整部署指南</span>
                <ArrowRight class="h-4 w-4" />
              </a>
              <a
                :href="withBase('/guide/smart-home-and-media')"
                class="inline-flex items-center gap-2 rounded-full border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-sky-400 hover:text-sky-600 dark:border-white/15 dark:text-slate-200"
              >
                <span>接入家居与影音库</span>
              </a>
            </div>
          </div>

          <div class="lg:col-span-7">
            <div
              class="overflow-hidden rounded-2xl border border-slate-800 bg-[#070b18] text-slate-100 shadow-xl"
            >
              <div
                class="flex items-center justify-between border-b border-white/10 px-4 py-2.5 text-xs text-slate-400"
              >
                <span class="font-mono">Docker Compose 快速启动</span>
                <button
                  type="button"
                  class="inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2 py-1 text-xs text-slate-300 transition hover:bg-white/10 hover:text-white"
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
