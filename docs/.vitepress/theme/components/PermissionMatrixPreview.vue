<script setup lang="ts">
import { computed, ref } from "vue";
import { Lock, ShieldAlert, ShieldCheck, Sparkles } from "lucide-vue-next";

type ScopeId = "default" | "family" | "owner";

interface PluginRow {
  name: string;
  desc: string;
  tiers: Record<
    ScopeId,
    { read: boolean; write: boolean; danger: boolean; note: string }
  >;
}

const scopes: { id: ScopeId; title: string; subtitle: string; badge: string }[] = [
  {
    id: "default",
    title: "默认基线规则",
    subtitle: "所有已启用聊天的兜底权限",
    badge: "仅只读",
  },
  {
    id: "family",
    title: "幸福小窝（家庭群）",
    subtitle: "在默认规则上叠加影音订阅与家居查控",
    badge: "只读 + 写入",
  },
  {
    id: "owner",
    title: "管理员私聊",
    subtitle: "完全覆盖，开放高危清理与运维操作",
    badge: "全量授权",
  },
];

const rows: PluginRow[] = [
  {
    name: "MoviePilot 私人影音库",
    desc: "搜片 / 查库存 / 订阅新片 / 关联删片清种",
    tiers: {
      default: { read: true, write: false, danger: false, note: "可搜片、查库、看存储空间" },
      family: { read: true, write: true, danger: false, note: "家人可自然语言订阅新片，删片工具不可见" },
      owner: { read: true, write: true, danger: true, note: "支持二次确认后关联清理源文件与整理记录" },
    },
  },
  {
    name: "Home Assistant 智能家居",
    desc: "查温湿度与设备状态 / 开关灯光家电",
    tiers: {
      default: { read: true, write: false, danger: false, note: "默认只读状态，不可控制设备" },
      family: { read: true, write: true, danger: false, note: "可控白名单灯光/空调，门锁与摄像头黑名单隔离" },
      owner: { read: true, write: true, danger: false, note: "管理员完整查控（仍受适配器实体黑名单约束）" },
    },
  },
  {
    name: "OpenSandbox 代码沙箱",
    desc: "隔离容器内运行 Python 数据分析与图表生成",
    tiers: {
      default: { read: true, write: true, danger: false, note: "无状态隔离沙箱，任务结束自动销毁" },
      family: { read: true, write: true, danger: false, note: "支持解析文件与生成图表回传" },
      owner: { read: true, write: true, danger: false, note: "支持完整文件处理与脚本计算" },
    },
  },
  {
    name: "ParrotBox 语音分享页",
    desc: "生成带 AI 封面图与电台朗读的公开分享页",
    tiers: {
      default: { read: true, write: true, danger: false, note: "可生成日报/周报分享页，不可撤回旧页" },
      family: { read: true, write: true, danger: false, note: "支持生成家庭观影/行程播报页" },
      owner: { read: true, write: true, danger: true, note: "可重新生成或一键撤回已发布页面" },
    },
  },
];

const activeScope = ref<ScopeId>("family");
const currentScopeMeta = computed(
  () => scopes.find((s) => s.id === activeScope.value) ?? scopes[1]!,
);
</script>

<template>
  <div class="bp-glass overflow-hidden rounded-3xl p-6 sm:p-8">
    <div
      class="flex flex-col justify-between gap-4 border-b border-slate-200/70 pb-6 md:flex-row md:items-end dark:border-white/10"
    >
      <div>
        <div
          class="inline-flex items-center gap-2 rounded-full bg-emerald-500/12 px-3 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-300"
        >
          <Lock class="h-3.5 w-3.5" />
          <span>100% 代码级硬拦截 · 非提示词约束</span>
        </div>
        <h3
          class="mt-3 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-white"
        >
          工作流 × 聊天 × 三级风险（读 / 写 / 高危）授权矩阵
        </h3>
        <p class="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
          点击切换不同聊天，直观感受同一套 AI 角色在「家庭群」与「管理员私聊」下物理可见的工具边界。
        </p>
      </div>

      <!-- Tri-color Legend -->
      <div class="flex flex-wrap items-center gap-3 text-xs">
        <span class="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
          <span class="h-2.5 w-4 rounded-sm bg-emerald-500" />
          只读 (Read)
        </span>
        <span class="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
          <span class="h-2.5 w-4 rounded-sm bg-amber-500" />
          写入 (Write)
        </span>
        <span class="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
          <span class="h-2.5 w-4 rounded-sm bg-rose-500" />
          高危 (Danger)
        </span>
      </div>
    </div>

    <!-- Scope Selector -->
    <div class="mt-6 grid gap-3 sm:grid-cols-3">
      <button
        v-for="scope in scopes"
        :key="scope.id"
        type="button"
        class="cursor-pointer rounded-2xl border p-4 text-left transition-all"
        :class="
          scope.id === activeScope
            ? 'border-sky-400/70 bg-sky-500/12 shadow-sm shadow-sky-500/15'
            : 'border-slate-200/80 bg-white/50 hover:border-sky-400/40 dark:border-white/10 dark:bg-white/[0.02]'
        "
        @click="activeScope = scope.id"
      >
        <div class="flex items-center justify-between gap-2">
          <span class="text-sm font-semibold text-slate-900 dark:text-white">
            {{ scope.title }}
          </span>
          <span
            class="rounded-full px-2 py-0.5 text-[11px] font-medium"
            :class="
              scope.id === activeScope
                ? 'bg-sky-500 text-white'
                : 'bg-slate-200/80 text-slate-600 dark:bg-white/10 dark:text-slate-300'
            "
          >
            {{ scope.badge }}
          </span>
        </div>
        <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">
          {{ scope.subtitle }}
        </p>
      </button>
    </div>

    <!-- Permission Matrix Table -->
    <div class="mt-6 overflow-x-auto">
      <table class="w-full min-w-[600px] border-collapse text-left text-sm">
        <thead>
          <tr
            class="border-b border-slate-200/80 text-xs uppercase tracking-wider text-slate-500 dark:border-white/10 dark:text-slate-400"
          >
            <th class="py-3 pr-4 font-semibold">插件模块</th>
            <th class="px-4 py-3 font-semibold">三色权限状态（{{ currentScopeMeta.title }}）</th>
            <th class="py-3 pl-4 font-semibold">实际生效边界</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-200/60 dark:divide-white/[0.07]">
          <tr v-for="row in rows" :key="row.name">
            <td class="py-4 pr-4 align-top">
              <div class="font-semibold text-slate-900 dark:text-white">
                {{ row.name }}
              </div>
              <div class="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                {{ row.desc }}
              </div>
            </td>
            <td class="px-4 py-4 align-top">
              <!-- Tri-color pill bar ("三色雪糕") -->
              <div class="inline-flex items-center gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-white/[0.06]">
                <span
                  class="rounded px-2 py-0.5 text-[11px] font-semibold transition-all"
                  :class="
                    row.tiers[activeScope].read
                      ? 'bg-emerald-500 text-white'
                      : 'bg-transparent text-slate-400 line-through dark:text-slate-600'
                  "
                >
                  读
                </span>
                <span
                  class="rounded px-2 py-0.5 text-[11px] font-semibold transition-all"
                  :class="
                    row.tiers[activeScope].write
                      ? 'bg-amber-500 text-white'
                      : 'bg-transparent text-slate-400 line-through dark:text-slate-600'
                  "
                >
                  写
                </span>
                <span
                  class="rounded px-2 py-0.5 text-[11px] font-semibold transition-all"
                  :class="
                    row.tiers[activeScope].danger
                      ? 'bg-rose-500 text-white'
                      : 'bg-transparent text-slate-400 line-through dark:text-slate-600'
                  "
                >
                  危
                </span>
              </div>
            </td>
            <td class="py-4 pl-4 align-top text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {{ row.tiers[activeScope].note }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- 3 Hard Barriers Footer -->
    <div
      class="mt-6 grid gap-3 border-t border-slate-200/70 pt-6 sm:grid-cols-3 dark:border-white/10"
    >
      <div class="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-300">
        <ShieldCheck class="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
        <div>
          <strong class="text-slate-900 dark:text-white">① 作用域查库算权</strong>：按当前工作流与聊天动态合并默认规则与特例覆盖。
        </div>
      </div>
      <div class="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-300">
        <Sparkles class="mt-0.5 h-4 w-4 shrink-0 text-sky-500" />
        <div>
          <strong class="text-slate-900 dark:text-white">② Schema 物理裁剪</strong>：未授权工具不会注入模型列表，防提示词注入越权。
        </div>
      </div>
      <div class="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-300">
        <ShieldAlert class="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
        <div>
          <strong class="text-slate-900 dark:text-white">③ 调用前后实时复检</strong>：中途撤回权限立刻抛 403 熔断，并落审计日志。
        </div>
      </div>
    </div>
  </div>
</template>
