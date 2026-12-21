<script setup lang="ts">
import { useLocale } from "../composables/useLocale";
import { computed, ref } from "vue";
import {
  Activity,
  Cpu,
  Database,
  FileAudio,
  Inbox,
  Send,
  ShieldCheck,
} from "lucide-vue-next";

const { t } = useLocale();

const steps = computed(() => [
  {
    num: "01",
    en: "INGEST & DEDUP",
    title: t("入站去重", "Ingest messages"),
    desc: t("BlueBubbles 消息转为带版本统一信封，按事件键幂等防重发。", "Each BlueBubbles event gets a unique key so retries don’t send duplicate replies."),
    icon: Inbox,
  },
  {
    num: "02",
    en: "MULTIMODAL",
    title: t("语音与识图", "Read attachments"),
    desc: t("自动转写语音附件、读取原图与链接卡片，正文留存本地库。", "Transcribe voice notes and process pictures and link previews."),
    icon: FileAudio,
  },
  {
    num: "03",
    en: "MEMORY & AUTH",
    title: t("记忆与授权", "Check access"),
    desc: t("前缀注入隔离长期记忆，代码层按聊天物理裁剪未授权工具。", "Load this chat’s memory and filter the tools the model can see."),
    icon: ShieldCheck,
  },
  {
    num: "04",
    en: "LAN MCP TOOLS",
    title: t("内网协同", "Call services"),
    desc: t("直连家里的智能家居、私人影音库、代码沙箱与电台分享页。", "Query a device, search your library or run a task in a sandbox."),
    icon: Cpu,
  },
  {
    num: "05",
    en: "REPLY & AUDIT",
    title: t("回传与审计", "Send the reply"),
    desc: t("结果安全发回原 iMessage 聊天，全链路轨迹与耗时落库可查。", "Reply in the original chat and record the result and timing."),
    icon: Send,
  },
]);

const donutSlices = computed(() => [
  { label: t("私人影音库（MoviePilot / Jellyfin）", "MoviePilot and Jellyfin"), pct: 36, color: "#8b5cf6", dash: "113.1 314.16", offset: "0" },
  { label: t("智能家居（Home Assistant）", "Home Assistant"), pct: 24, color: "#f59e0b", dash: "75.4 314.16", offset: "-113.1" },
  { label: t("定时提醒与电台日报（ParrotBox）", "Reminders and audio recaps"), pct: 22, color: "#0a84ff", dash: "69.1 314.16", offset: "-188.5" },
  { label: t("长期记忆与隔离沙箱（OpenSandbox）", "Memory and OpenSandbox"), pct: 18, color: "#10b981", dash: "56.5 314.16", offset: "-257.6" },
]);

const hoveredSlice = ref<number | null>(null);
</script>

<template>
  <div class="space-y-10">
    <!-- 5-Step End-to-End Strip (MoviePilot-inspired numbered cards) -->
    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      <div
        v-for="(step, idx) in steps"
        :key="step.num"
        class="bp-reveal bp-card bp-card-interactive rounded-2xl p-5"
        :data-delay="idx * 70"
      >
        <div class="flex items-center justify-between">
          <span
            class="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500/12 text-sky-500 dark:text-sky-400"
          >
            <component :is="step.icon" class="h-4 w-4" />
          </span>
          <span class="font-mono text-xs font-bold text-slate-400 dark:text-slate-500">
            {{ step.num }}
          </span>
        </div>
        <h3 class="bp-card-h3 mt-4 text-slate-900 dark:text-white">
          {{ step.title }}
        </h3>
        <div class="mt-1 font-mono text-[10px] tracking-wider text-sky-600/80 dark:text-sky-400/80">
          {{ step.en }}
        </div>
        <p class="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
          {{ step.desc }}
        </p>
      </div>
    </div>

    <!-- Architecture Diagram + Live Data Charts -->
    <div class="grid gap-6 lg:grid-cols-12">
      <!-- Chart 1: Animated Local-First Architecture Topology -->
      <div class="bp-reveal bp-card rounded-3xl p-6 lg:col-span-12">
        <div class="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div class="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-600 dark:text-sky-400">
              <Database class="h-3.5 w-3.5" />
              <span>LOCAL-FIRST TOPOLOGY</span>
            </div>
            <h3 class="bp-card-h3 mt-1 text-slate-900 dark:text-white">
              {{ t("从 iMessage 到家庭服务", "From Messages to your server") }}
            </h3>
          </div>
          <span
            class="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-600 dark:text-emerald-300"
          >
            {{ t("PostgreSQL 16 · 自托管", "PostgreSQL 16 · Self-hosted") }}
          </span>
        </div>

        <div
          class="overflow-x-auto rounded-2xl border border-slate-200/80 bg-[#f8f9fc] p-4 dark:border-white/8 dark:bg-[#060a16]"
        >
          <svg viewBox="0 0 980 230" class="w-full min-w-[740px]">
            <!-- LAN boundary box -->
            <rect
              x="220"
              y="12"
              width="748"
              height="206"
              rx="20"
              class="fill-sky-500/[0.04] stroke-sky-500/35 dark:fill-sky-500/[0.05] dark:stroke-sky-400/30"
              stroke-dasharray="6 6"
            />
            <text
              x="242"
              y="34"
              class="fill-[#0071e3] dark:fill-sky-400"
              font-size="11"
              font-family="monospace"
              font-weight="700"
            >
              {{ t("HOME LAN / PRIVATE NAS DOCKER NETWORK（100% 本地私有部署）", "HOME NETWORK / SELF-HOSTED DOCKER SERVICES") }}
            </text>

            <!-- Animated flow lines -->
            <path d="M182,115 L252,115" fill="none" stroke="#0a84ff" stroke-width="2.5" class="bp-flow-line" />
            <path d="M406,115 L466,115" fill="none" stroke="#38bdf8" stroke-width="2.5" class="bp-flow-line" />
            <path
              d="M674,115 C714,115 714,68 756,68 M674,115 L756,115 M674,115 C714,115 714,162 756,162"
              fill="none"
              stroke="#10b981"
              stroke-width="2.2"
              class="bp-flow-line"
            />

            <!-- Node 1: Apple Family Devices -->
            <g transform="translate(14, 65)">
              <rect width="168" height="100" rx="16" class="fill-white stroke-[#0071e3] dark:fill-[#0f172a]" stroke-width="1.5" />
              <text x="16" y="28" fill="#0071e3" class="dark:fill-sky-400" font-size="10" font-family="monospace" font-weight="700">FAMILY ENTRY</text>
              <text x="16" y="52" class="fill-slate-900 dark:fill-white" font-size="14" font-weight="700">{{ t("iMessage 原生入口", "Messages") }}</text>
              <text x="16" y="74" class="fill-slate-500 dark:fill-slate-400" font-size="11">iPhone · iPad · Mac</text>
              <text x="16" y="90" class="fill-slate-500 dark:fill-slate-400" font-size="11">{{ t("文字 / 语音 / 图片直达", "Text, voice and photos") }}</text>
            </g>

            <!-- Node 2: BlueBubbles -->
            <g transform="translate(252, 70)">
              <rect width="154" height="90" rx="16" class="fill-white stroke-slate-300 dark:fill-[#111827] dark:stroke-white/15" />
              <text x="16" y="27" fill="#0071e3" class="dark:fill-sky-400" font-size="10" font-family="monospace" font-weight="700">GATEWAY</text>
              <text x="16" y="50" class="fill-slate-900 dark:fill-white" font-size="13.5" font-weight="700">BlueBubbles</text>
              <text x="16" y="71" class="fill-slate-500 dark:fill-slate-400" font-size="11">Webhook + REST</text>
            </g>

            <!-- Node 3: BubblePilot Core -->
            <g transform="translate(466, 52)">
              <rect width="208" height="126" rx="18" class="fill-white stroke-[#0071e3] dark:fill-[#0d1b35] dark:stroke-sky-400" stroke-width="1.6" />
              <text x="16" y="26" fill="#0071e3" class="dark:fill-sky-400" font-size="10" font-family="monospace" font-weight="700">BUBBLEPILOT CORE</text>
              <text x="16" y="49" class="fill-slate-900 dark:fill-white" font-size="14.5" font-weight="800">{{ t("编排 · 记忆 · 硬权限", "Flows · Memory · Access") }}</text>
              <rect x="16" y="62" width="176" height="22" rx="6" class="fill-emerald-500/12" />
              <text x="24" y="77" class="fill-emerald-700 dark:fill-emerald-300" font-size="10.5" font-weight="600">{{ t("代码级三色权限裁剪 & 403 复检", "Tool filters and access checks") }}</text>
              <rect x="16" y="90" width="176" height="22" rx="6" class="fill-sky-500/12" />
              <text x="24" y="105" class="fill-sky-700 dark:fill-sky-200" font-size="10.5">{{ t("PostgreSQL 归档 / 记忆 / 审计", "PostgreSQL archives and audit logs") }}</text>
            </g>

            <!-- Node 4A: MoviePilot + Jellyfin -->
            <g transform="translate(756, 46)">
              <rect width="194" height="44" rx="12" class="fill-violet-50 stroke-violet-400/60 dark:fill-[#1a1333] dark:stroke-violet-500/60" />
              <text x="14" y="20" class="fill-violet-700 dark:fill-violet-300" font-size="11.5" font-weight="700">MoviePilot + Jellyfin</text>
              <text x="14" y="35" class="fill-slate-600 dark:fill-slate-400" font-size="10">{{ t("私人影音库 · 查片 / 订阅 / 清盘", "Search and subscribe") }}</text>
            </g>

            <!-- Node 4B: Home Assistant -->
            <g transform="translate(756, 94)">
              <rect width="194" height="44" rx="12" class="fill-amber-50 stroke-amber-400/60 dark:fill-[#231a0d] dark:stroke-amber-500/60" />
              <text x="14" y="20" class="fill-amber-700 dark:fill-amber-300" font-size="11.5" font-weight="700">Home Assistant</text>
              <text x="14" y="35" class="fill-slate-600 dark:fill-slate-400" font-size="10">{{ t("智能家居 · 实体黑名单硬隔离", "Device status and history") }}</text>
            </g>

            <!-- Node 4C: Sandbox + ParrotBox -->
            <g transform="translate(756, 142)">
              <rect width="194" height="44" rx="12" class="fill-emerald-50 stroke-emerald-400/60 dark:fill-[#0d231d] dark:stroke-emerald-500/60" />
              <text x="14" y="20" class="fill-emerald-700 dark:fill-emerald-300" font-size="11.5" font-weight="700">OpenSandbox &amp; ParrotBox</text>
              <text x="14" y="35" class="fill-slate-600 dark:fill-slate-400" font-size="10">{{ t("隔离 Python 沙箱 · 电台语音分享页", "Python sandbox and audio recaps") }}</text>
            </g>
          </svg>
        </div>
      </div>

      <!-- Chart 2: Donut Chart of Family Tool Usage -->
      <div class="bp-reveal bp-card rounded-3xl p-6 lg:col-span-6" data-delay="80">
        <div class="flex items-center justify-between">
          <div>
            <div class="text-xs font-semibold text-violet-600 dark:text-violet-400">
              SCENARIO BREAKDOWN
            </div>
            <h3 class="bp-card-h3 mt-1 text-slate-900 dark:text-white">
              {{ t("插件调用分布示例", "Sample tool usage") }}
            </h3>
          </div>
          <Activity class="h-4 w-4 text-slate-400" />
        </div>

        <div class="mt-6 flex flex-col items-center gap-6 sm:flex-row">
          <div class="relative shrink-0">
            <svg viewBox="0 0 140 140" class="h-40 w-40 -rotate-90">
              <circle
                cx="70"
                cy="70"
                r="50"
                fill="none"
                stroke="rgba(148,163,184,0.12)"
                stroke-width="18"
              />
              <circle
                v-for="(slice, idx) in donutSlices"
                :key="slice.label"
                cx="70"
                cy="70"
                r="50"
                fill="none"
                :stroke="slice.color"
                :stroke-width="hoveredSlice === idx ? 22 : 18"
                :stroke-dasharray="slice.dash"
                :stroke-dashoffset="slice.offset"
                class="cursor-pointer transition-all duration-200"
                @mouseenter="hoveredSlice = idx"
                @mouseleave="hoveredSlice = null"
              />
            </svg>
            <div
              class="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center"
            >
              <span class="text-2xl font-extrabold text-slate-900 dark:text-white">
                {{ hoveredSlice !== null ? `${donutSlices[hoveredSlice]!.pct}%` : "100%" }}
              </span>
              <span class="text-[11px] text-slate-500 dark:text-slate-400">
                {{ hoveredSlice !== null ? t("该类占比", "Share") : t("全部调用", "Total") }}
              </span>
            </div>
          </div>

          <div class="w-full space-y-2.5 text-xs">
            <button type="button"
              @focus="hoveredSlice = idx"
              @blur="hoveredSlice = null"
              @click="hoveredSlice = idx"
              v-for="(slice, idx) in donutSlices"
              :key="slice.label"
              class="flex w-full cursor-pointer items-center justify-between rounded-xl border border-transparent px-3 py-2 transition"
              :class="
                hoveredSlice === idx
                  ? 'border-sky-400/30 bg-sky-500/10'
                  : 'bg-slate-100/70 dark:bg-white/[0.03]'
              "
              @mouseenter="hoveredSlice = idx"
              @mouseleave="hoveredSlice = null"
            >
              <span class="flex items-center gap-2 text-slate-700 dark:text-slate-200">
                <span
                  class="h-2.5 w-2.5 shrink-0 rounded-full"
                  :style="{ backgroundColor: slice.color }"
                />
                <span>{{ slice.label }}</span>
              </span>
              <span class="font-mono font-bold text-slate-900 dark:text-white">
                {{ slice.pct }}%
              </span>
            </button>
          </div>
        </div>
      </div>

      <!-- Chart 3: Efficiency & Token Cost Bar Comparison -->
      <div class="bp-reveal bp-card rounded-3xl p-6 lg:col-span-6" data-delay="160">
        <div>
          <div class="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            COST &amp; RELIABILITY
          </div>
          <h3 class="bp-card-h3 mt-1 text-slate-900 dark:text-white">
            {{ t("缓存与模型切换示例", "Cache and failover examples") }}
          </h3>
          <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {{ t("这些数值用于说明指标含义，实际表现取决于模型、网络与聊天内容。", "These are sample values. Results depend on your model, network and messages.") }}
          </p>
        </div>

        <div class="mt-6 space-y-4 text-xs">
          <div>
            <div class="mb-1.5 flex justify-between font-medium">
              <span class="text-slate-700 dark:text-slate-200">{{ t("提示词缓存命中率", "Prompt cache hit rate") }}</span>
              <span class="font-mono font-bold text-emerald-500">92.4%</span>
            </div>
            <div class="h-3 overflow-hidden rounded-full bg-slate-200/70 dark:bg-white/10">
              <div class="h-full w-[92.4%] rounded-full bg-gradient-to-r from-sky-500 to-emerald-400" />
            </div>
          </div>

          <div>
            <div class="mb-1.5 flex justify-between font-medium">
              <span class="text-slate-700 dark:text-slate-200">{{ t("记忆压缩重试节省的 Token", "Tokens saved on memory retries") }}</span>
              <span class="font-mono font-bold text-sky-500">64%</span>
            </div>
            <div class="h-3 overflow-hidden rounded-full bg-slate-200/70 dark:bg-white/10">
              <div class="h-full w-[64%] rounded-full bg-gradient-to-r from-indigo-500 to-sky-400" />
            </div>
          </div>

          <div>
            <div class="mb-1.5 flex justify-between font-medium">
              <span class="text-slate-700 dark:text-slate-200">{{ t("切换备用模型耗时（以 1 秒为刻度）", "Time to switch models (1 s scale)") }}</span>
              <span class="font-mono font-bold text-amber-500">0.8 s</span>
            </div>
            <div class="h-3 overflow-hidden rounded-full bg-slate-200/70 dark:bg-white/10">
              <div class="h-full w-[80%] rounded-full bg-gradient-to-r from-amber-500 to-orange-400" />
            </div>
          </div>

          <div>
            <div class="mb-1.5 flex justify-between font-medium">
              <span class="text-slate-700 dark:text-slate-200">{{ t("未授权调用拦截比例", "Blocked unauthorized calls") }}</span>
              <span class="font-mono font-bold text-emerald-500">100%</span>
            </div>
            <div class="h-3 overflow-hidden rounded-full bg-slate-200/70 dark:bg-white/10">
              <div class="h-full w-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
