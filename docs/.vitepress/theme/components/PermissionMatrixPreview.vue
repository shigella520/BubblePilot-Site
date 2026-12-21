<script setup lang="ts">
import { ref } from "vue";
import { withBase } from "vitepress";
import { ArrowUpRight, Check, Minus, ShieldCheck } from "lucide-vue-next";

const scopes = ["默认规则", "家庭群", "管理员私聊"];
const levels = ["读取", "写入", "高危"];
// Each number counts the cumulative permission levels enabled for this example.
const rows = [
  {
    name: "MoviePilot",
    access: [1, 2, 3],
    notes: ["可以找片、查库存和存储空间。", "可以查片和订阅，无法删除影片。", "经管理员确认后，可批量清理影片。"],
  },
  {
    name: "Home Assistant",
    access: [1, 1, 1],
    notes: ["只能查询设备状态和历史记录。", "可以查空调和灯光状态，门锁与摄像头已过滤。", "适配器只读，管理员也不能操作开关。"],
  },
  {
    name: "OpenSandbox",
    access: [1, 2, 2],
    notes: ["只开放只读工具。", "可以在隔离环境分析附件，生成图表。", "可以在隔离环境分析附件和运行脚本。"],
  },
  {
    name: "ParrotBox",
    access: [1, 2, 3],
    notes: ["不能生成或撤回分享页。", "可以生成语音日报，无法撤回已发布的页面。", "可以重新生成语音，或撤回已发布的分享页。"],
  },
];
const scope = ref(1);
</script>

<template>
  <div class="permissions">
    <div class="top">
      <div>
        <h3>谁可以做什么？</h3>
        <p>切换聊天，试试看同一个助手的权限有何不同。</p>
      </div>
      <div class="switcher" role="group" aria-label="选择权限示例">
        <button v-for="(name, i) in scopes" :key="name" type="button" :aria-pressed="scope === i" @click="scope = i">{{ name }}</button>
      </div>
    </div>
    <ul aria-live="polite">
      <li v-for="row in rows" :key="row.name">
        <strong>{{ row.name }}</strong>
        <div class="levels">
          <span v-for="(label, i) in levels" :key="label" :class="{ enabled: row.access[scope]! > i }">
            <Check v-if="row.access[scope]! > i" aria-hidden="true" /><Minus v-else aria-hidden="true" />
            <span class="sr-only">{{ row.access[scope]! > i ? '已授权' : '未授权' }}</span>{{ label }}
          </span>
        </div>
        <p>{{ row.notes[scope] }}</p>
      </li>
    </ul>
    <div class="foot">
      <p><ShieldCheck />以上为配置示例。系统会在工具调用前复核权限。</p>
      <a :href="withBase('/guide/plugins-and-permissions')">查看授权指南<ArrowUpRight /></a>
    </div>
  </div>
</template>

<style scoped>
.permissions {
  border-radius: 28px;
  background: var(--bp-bg-card);
  border: 1px solid var(--bp-border);
  padding: clamp(20px, 3vw, 40px);
  box-shadow: var(--bp-shadow-card);
}
.top, .switcher, .levels, .levels > span, .foot, .foot p, .foot a {
  display: flex;
  align-items: center;
  gap: 6px;
}
.top, .foot { justify-content: space-between; gap: 22px; }
h3 { margin-bottom: 8px; font-size: 26px; font-weight: 700; line-height: 1.3; letter-spacing: -.025em; }
p { font-size: 14px; color: var(--bp-text-muted); line-height: 1.65; }
.switcher { background: var(--bp-bg-subtle); border-radius: 16px; padding: 5px; }
button { flex: auto; padding: 0 18px; height: 42px; font-size: 14px; white-space: nowrap; border-radius: 12px; color: var(--bp-text-muted); cursor: pointer; transition: .2s; }
button[aria-pressed=true] { background: var(--bp-bg-card-strong); font-weight: 650; color: var(--vp-c-brand-1); box-shadow: 0 2px 5px #112a4b17; }
ul { padding: 0; margin: 30px 0 20px; list-style: none; border-top: 1px solid var(--bp-border); }
li { display: grid; align-items: center; grid-template-columns: minmax(140px,1fr) minmax(230px,1.25fr) 2.2fr; gap: 18px; padding: 22px 0; border-bottom: 1px solid var(--bp-border); }
.levels > span { display: inline-flex; background: var(--bp-bg-subtle); color: var(--bp-text-subtle); font-size: 12px; padding: 2px 9px; border-radius: 9px; font-weight: 550; gap: 4px; transition: .28s; }
.levels svg { width: 14px; height: 14px; stroke-width: 2.6; }
.enabled:nth-child(1) { --tone: #008163; }
.enabled:nth-child(2) { --tone: #a45804; }
.enabled:nth-child(3) { --tone: #c53349; }
.levels .enabled { color: var(--tone); background: color-mix(in srgb, var(--tone) 10%, transparent); }
.dark .levels .enabled { color: color-mix(in srgb, var(--tone), white 48%); background: color-mix(in srgb, var(--tone) 26%, transparent); }
.foot svg { width: 17px; height: 17px; flex-shrink: 0; }
.foot a { white-space: nowrap; color: var(--vp-c-brand-1); font-weight: 600; font-size: 14px; }
.foot p { font-size: 13px; }
@media(max-width: 850px) {
  .top, .foot { align-items: stretch; flex-direction: column; gap: 16px; }
  button { font-size: 13px; padding-inline: 4px; }
  li { grid-template-columns: 1fr auto; gap: 8px; }
  li p { grid-column: 1/-1; }
  h3 { font-size: 23px; }
}
@media(max-width: 465px) {
  li { grid-template-columns: 1fr; padding: 16px 0; }
  li p { min-height: 3.3em; font-size: 13px; }
  button { font-size: 12px; }
}
</style>
