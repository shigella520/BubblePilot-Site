<script setup lang="ts">
import { useLocale } from "../composables/useLocale";

const { t } = useLocale();

defineProps<{
  type:
    | "architecture"
    | "deploy-flow"
    | "webhook-flow"
    | "plugin-arch"
    | "permission-layers"
    | "memory-lifecycle"
    | "security-boundary";
  caption?: string;
}>();
</script>

<template>
  <figure class="bp-doc-diagram my-6 overflow-hidden rounded-2xl border border-slate-200/90 bg-[#f8f9fc] p-4 shadow-xs dark:border-white/10 dark:bg-[#080d1c]">
    <div class="overflow-x-auto">
      <!-- 1. ARCHITECTURE OVERVIEW -->
      <svg
        v-if="type === 'architecture'"
        viewBox="0 0 880 220"
        class="w-full min-w-[660px]"
      >
        <rect
          x="196"
          y="10"
          width="674"
          height="200"
          rx="18"
          class="fill-sky-500/[0.04] stroke-sky-500/35 dark:stroke-sky-400/30"
          stroke-dasharray="6 6"
        />
        <text x="214" y="30" class="fill-[#0071e3] dark:fill-sky-400" font-size="10.5" font-family="monospace" font-weight="700">
          PRIVATE NAS / LOCAL DOCKER NETWORK
        </text>
        <path d="M164,112 L222,112 M364,112 L416,112" fill="none" stroke="#0a84ff" stroke-width="2.2" class="bp-flow-line" />
        <path d="M612,112 C644,112 644,64 676,64 M612,112 L676,112 M612,112 C644,112 644,160 676,160" fill="none" stroke="#10b981" stroke-width="2" class="bp-flow-line" />

        <g transform="translate(10, 66)">
          <rect width="154" height="92" rx="14" class="fill-white stroke-[#0071e3] dark:fill-[#0f172a]" stroke-width="1.5" />
          <text x="14" y="26" fill="#0071e3" class="dark:fill-sky-400" font-size="9.5" font-family="monospace" font-weight="700">APPLE FAMILY</text>
          <text x="14" y="48" class="fill-slate-900 dark:fill-white" font-size="13.5" font-weight="700">{{ t("iMessage 入口", "Messages") }}</text>
          <text x="14" y="68" class="fill-slate-500 dark:fill-slate-400" font-size="10.5">{{ t("文字 / 语音 / 图片", "Text, voice and photos") }}</text>
          <text x="14" y="82" class="fill-slate-500 dark:fill-slate-400" font-size="10.5">{{ t("全家人零门槛共用", "One chat for the family") }}</text>
        </g>

        <g transform="translate(222, 70)">
          <rect width="142" height="84" rx="14" class="fill-white stroke-slate-300 dark:fill-[#111827] dark:stroke-white/15" />
          <text x="14" y="25" fill="#0071e3" class="dark:fill-sky-400" font-size="9.5" font-family="monospace" font-weight="700">GATEWAY</text>
          <text x="14" y="47" class="fill-slate-900 dark:fill-white" font-size="13" font-weight="700">BlueBubbles</text>
          <text x="14" y="67" class="fill-slate-500 dark:fill-slate-400" font-size="10.5">Webhook / REST</text>
        </g>

        <g transform="translate(416, 48)">
          <rect width="196" height="128" rx="16" class="fill-white stroke-[#0071e3] dark:fill-[#0d1b35] dark:stroke-sky-400" stroke-width="1.6" />
          <text x="14" y="24" fill="#0071e3" class="dark:fill-sky-400" font-size="9.5" font-family="monospace" font-weight="700">BUBBLEPILOT CORE</text>
          <text x="14" y="45" class="fill-slate-900 dark:fill-white" font-size="13.5" font-weight="800">{{ t("归档 · 记忆 · 工作流", "Archive · Memory · Flows") }}</text>
          <rect x="14" y="56" width="168" height="24" rx="6" class="fill-emerald-500/12" />
          <text x="22" y="72" class="fill-emerald-700 dark:fill-emerald-300" font-size="10" font-weight="600">{{ t("三色硬权限网关 (Code Guard)", "Tool permissions") }}</text>
          <rect x="14" y="88" width="168" height="24" rx="6" class="fill-sky-500/12" />
          <text x="22" y="104" class="fill-sky-700 dark:fill-sky-200" font-size="10">PostgreSQL 16 + pgvector</text>
        </g>

        <g transform="translate(676, 42)">
          <rect width="180" height="42" rx="10" class="fill-violet-50 stroke-violet-400/60 dark:fill-[#1a1333]" />
          <text x="12" y="19" class="fill-violet-700 dark:fill-violet-300" font-size="11" font-weight="700">MoviePilot / Jellyfin</text>
          <text x="12" y="34" class="fill-slate-600 dark:fill-slate-400" font-size="9.5">{{ t("查库 · 订阅 · 后台清盘", "Search and subscribe") }}</text>
        </g>
        <g transform="translate(676, 91)">
          <rect width="180" height="42" rx="10" class="fill-amber-50 stroke-amber-400/60 dark:fill-[#231a0d]" />
          <text x="12" y="19" class="fill-amber-700 dark:fill-amber-300" font-size="11" font-weight="700">Home Assistant</text>
          <text x="12" y="34" class="fill-slate-600 dark:fill-slate-400" font-size="9.5">{{ t("查询家居 · 黑名单硬隔离", "Read device states") }}</text>
        </g>
        <g transform="translate(676, 140)">
          <rect width="180" height="42" rx="10" class="fill-emerald-50 stroke-emerald-400/60 dark:fill-[#0d231d]" />
          <text x="12" y="19" class="fill-emerald-700 dark:fill-emerald-300" font-size="11" font-weight="700">{{ t("Sandbox · 生图 · ParrotBox", "Sandbox · Images · Audio") }}</text>
          <text x="12" y="34" class="fill-slate-600 dark:fill-slate-400" font-size="9.5">{{ t("隔离代码 · 绘图 · 电台日报", "Run Python or create media") }}</text>
        </g>
      </svg>

      <!-- 2. DEPLOYMENT 4-STAGE FLOW -->
      <svg
        v-else-if="type === 'deploy-flow'"
        viewBox="0 0 860 130"
        class="w-full min-w-[640px]"
      >
        <path d="M196,65 L230,65 M416,65 L450,65 M636,65 L670,65" fill="none" stroke="#0a84ff" stroke-width="2.2" class="bp-flow-line" />
        <g v-for="(s, i) in [
          { n: 'STEP 01', t: t('准备 BlueBubbles', 'Set up BlueBubbles'), d: t('局域网 Mac 正常收发 iMessage', 'Test iMessage on your Mac'), c: '#0071e3' },
          { n: 'STEP 02', t: t('生成密钥与双密码', 'Create secrets'), d: t('5 组独立 Secret + 2 套 scrypt', 'Five keys and two passwords'), c: '#8b5cf6' },
          { n: 'STEP 03', t: t('Docker Compose 启动', 'Start Compose'), d: 'PostgreSQL + App + SearXNG', c: '#10b981' },
          { n: 'STEP 04', t: t('后台启用监听与路由', 'Enable a chat'), d: t('配置 Webhook、AI 路由与工作流', 'Webhook, routing and flows'), c: '#f59e0b' },
        ]" :key="s.n" :transform="`translate(${10 + i * 220}, 16)`">
          <rect width="186" height="98" rx="14" class="fill-white stroke-slate-200 dark:fill-[#0f172a] dark:stroke-white/12" stroke-width="1.3" />
          <text x="14" y="26" :fill="s.c" font-size="10" font-family="monospace" font-weight="700">{{ s.n }}</text>
          <text x="14" y="50" class="fill-slate-900 dark:fill-white" font-size="13" font-weight="700">{{ s.t }}</text>
          <text x="14" y="73" class="fill-slate-500 dark:fill-slate-400" font-size="10.5">{{ s.d }}</text>
        </g>
      </svg>

      <!-- 3. WEBHOOK & LISTEN SCOPE FLOW -->
      <svg
        v-else-if="type === 'webhook-flow'"
        viewBox="0 0 860 150"
        class="w-full min-w-[640px]"
      >
        <path d="M174,75 L210,75 M384,75 L420,75 M594,75 C626,75 626,42 660,42 M594,75 C626,75 626,108 660,108" fill="none" stroke="#0a84ff" stroke-width="2" class="bp-flow-line" />
        <g transform="translate(10, 35)">
          <rect width="164" height="80" rx="14" class="fill-white stroke-[#0071e3] dark:fill-[#0f172a]" stroke-width="1.4" />
          <text x="14" y="26" fill="#0071e3" font-size="10" font-family="monospace" font-weight="700">WEBHOOK</text>
          <text x="14" y="49" class="fill-slate-900 dark:fill-white" font-size="13" font-weight="700">{{ t("Secret 验签 + 去重", "Verify and deduplicate") }}</text>
          <text x="14" y="67" class="fill-slate-500 dark:fill-slate-400" font-size="10">{{ t("防重投产生重复回复", "Ignore repeated events") }}</text>
        </g>
        <g transform="translate(210, 35)">
          <rect width="174" height="80" rx="14" class="fill-white stroke-slate-300 dark:fill-[#0f172a] dark:stroke-white/15" />
          <text x="14" y="26" fill="#8b5cf6" font-size="10" font-family="monospace" font-weight="700">ENVELOPE</text>
          <text x="14" y="49" class="fill-slate-900 dark:fill-white" font-size="13" font-weight="700">{{ t("统一消息信封", "Normalize the event") }}</text>
          <text x="14" y="67" class="fill-slate-500 dark:fill-slate-400" font-size="10">{{ t("正文 · 语音 · 图片 · 引用", "Text, voice, images, replies") }}</text>
        </g>
        <g transform="translate(420, 35)">
          <rect width="174" height="80" rx="14" class="fill-white stroke-amber-500/60 dark:fill-[#0f172a]" />
          <text x="14" y="26" fill="#d97706" font-size="10" font-family="monospace" font-weight="700">SCOPE FILTER</text>
          <text x="14" y="49" class="fill-slate-900 dark:fill-white" font-size="13" font-weight="700">{{ t("聊天监听开关判断", "Check monitoring") }}</text>
          <text x="14" y="67" class="fill-slate-500 dark:fill-slate-400" font-size="10">{{ t("默认全部关闭，显式开启", "Off by default") }}</text>
        </g>
        <g transform="translate(660, 14)">
          <rect width="188" height="54" rx="12" class="fill-emerald-50 stroke-emerald-500/60 dark:fill-[#0d231d]" />
          <text x="12" y="23" class="fill-emerald-700 dark:fill-emerald-300" font-size="11.5" font-weight="700">{{ t("已启用监听", "Enabled") }}</text>
          <text x="12" y="41" class="fill-slate-600 dark:fill-slate-300" font-size="10">{{ t("归档正文 + 触发工作流", "Archive and trigger flows") }}</text>
        </g>
        <g transform="translate(660, 82)">
          <rect width="188" height="54" rx="12" class="fill-slate-100 stroke-slate-300 dark:fill-white/[0.04] dark:stroke-white/12" />
          <text x="12" y="23" class="fill-slate-700 dark:fill-slate-200" font-size="11.5" font-weight="700">{{ t("未启用监听", "Disabled") }}</text>
          <text x="12" y="41" class="fill-slate-500 dark:fill-slate-400" font-size="10">{{ t("仅记发现元数据，不落正文", "Discovery metadata only") }}</text>
        </g>
      </svg>

      <!-- 4. THIN-ADAPTER PLUGIN ARCHITECTURE -->
      <svg
        v-else-if="type === 'plugin-arch'"
        viewBox="0 0 860 175"
        class="w-full min-w-[640px]"
      >
        <path d="M214,88 L272,88 M546,88 L604,88" fill="none" stroke="#0a84ff" stroke-width="2.2" class="bp-flow-line" />
        <g transform="translate(12, 34)">
          <rect width="202" height="108" rx="16" class="fill-white stroke-[#0071e3] dark:fill-[#0f172a]" stroke-width="1.5" />
          <text x="14" y="26" fill="#0071e3" font-size="10" font-family="monospace" font-weight="700">BUBBLEPILOT APP</text>
          <text x="14" y="50" class="fill-slate-900 dark:fill-white" font-size="13.5" font-weight="700">{{ t("主应用 + 硬权限层", "BubblePilot") }}</text>
          <text x="14" y="72" class="fill-slate-500 dark:fill-slate-400" font-size="10.5">{{ t("• 绝不在宿主执行插件脚本", "• No plugin scripts on host") }}</text>
          <text x="14" y="90" class="fill-slate-500 dark:fill-slate-400" font-size="10.5">{{ t("• Bearer Token 加密存储", "• Encrypted bearer token") }}</text>
        </g>
        <g transform="translate(272, 24)">
          <rect width="274" height="128" rx="16" class="fill-emerald-50/70 stroke-emerald-500/60 dark:fill-[#091c18]" stroke-width="1.5" />
          <text x="16" y="26" class="fill-emerald-700 dark:fill-emerald-400" font-size="10" font-family="monospace" font-weight="700">THIN MCP ADAPTER CONTAINER</text>
          <text x="16" y="50" class="fill-slate-900 dark:fill-white" font-size="13.5" font-weight="700">{{ t("薄封装适配容器（独立 Docker）", "Adapter container") }}</text>
          <text x="16" y="74" class="fill-slate-600 dark:fill-slate-300" font-size="10.5">{{ t("• 拆分 读 / 写 / 高危 细粒度工具", "• Read, write and high-risk tools") }}</text>
          <text x="16" y="92" class="fill-slate-600 dark:fill-slate-300" font-size="10.5">{{ t("• 敏感实体黑名单 / 限额 / 异步清理作业", "• Filters, quotas and cleanup jobs") }}</text>
          <text x="16" y="110" class="fill-slate-600 dark:fill-slate-300" font-size="10.5">{{ t("• 通过 Docker 内网 bubblepilot_mcp 互通", "• Private bubblepilot_mcp network") }}</text>
        </g>
        <g transform="translate(604, 24)">
          <rect width="244" height="128" rx="16" class="fill-white stroke-slate-300 dark:fill-[#0f172a] dark:stroke-white/15" />
          <text x="16" y="26" fill="#8b5cf6" font-size="10" font-family="monospace" font-weight="700">YOUR LOCAL / UPSTREAM SERVICES</text>
          <text x="16" y="52" class="fill-slate-900 dark:fill-white" font-size="12.5" font-weight="700">Home Assistant (8123)</text>
          <text x="16" y="74" class="fill-slate-900 dark:fill-white" font-size="12.5" font-weight="700">MoviePilot v3 (3001) + Jellyfin</text>
          <text x="16" y="96" class="fill-slate-900 dark:fill-white" font-size="12.5" font-weight="700">{{ t("OpenSandbox Server / 生图 API", "Sandbox / Image API") }}</text>
          <text x="16" y="116" class="fill-slate-500 dark:fill-slate-400" font-size="10">{{ t("凭据仅存在适配容器，与主库解耦", "Service keys stay in the adapter") }}</text>
        </g>
      </svg>

      <!-- 5. THREE-LAYER CODE-LEVEL PERMISSION GUARDRAILS -->
      <svg
        v-else-if="type === 'permission-layers'"
        viewBox="0 0 860 155"
        class="w-full min-w-[640px]"
      >
        <path d="M266,78 L302,78 M558,78 L594,78" fill="none" stroke="#10b981" stroke-width="2.2" class="bp-flow-line" />
        <g transform="translate(10, 22)">
          <rect width="256" height="112" rx="16" class="fill-white stroke-emerald-500/60 dark:fill-[#0f172a]" stroke-width="1.5" />
          <text x="16" y="28" fill="#10b981" font-size="10" font-family="monospace" font-weight="700">LAYER 1 · SCOPE RESOLVER</text>
          <text x="16" y="52" class="fill-slate-900 dark:fill-white" font-size="13.5" font-weight="700">{{ t("工作流 × 聊天 实时算权", "Check chat and workflow") }}</text>
          <text x="16" y="75" class="fill-slate-500 dark:fill-slate-400" font-size="10.5">{{ t("合并「默认规则」与「指定聊天覆盖」", "Resolve defaults and overrides") }}</text>
          <text x="16" y="94" class="fill-slate-500 dark:fill-slate-400" font-size="10.5">{{ t("按 读 / 写 / 高危 算出工具白名单", "Build a list of allowed tools") }}</text>
        </g>
        <g transform="translate(302, 22)">
          <rect width="256" height="112" rx="16" class="fill-white stroke-[#0071e3] dark:fill-[#0f172a]" stroke-width="1.5" />
          <text x="16" y="28" fill="#0071e3" font-size="10" font-family="monospace" font-weight="700">LAYER 2 · SCHEMA PRUNING</text>
          <text x="16" y="52" class="fill-slate-900 dark:fill-white" font-size="13.5" font-weight="700">{{ t("发给模型前物理剔除", "Filter model input") }}</text>
          <text x="16" y="75" class="fill-slate-500 dark:fill-slate-400" font-size="10.5">{{ t("未授权工具不出现在 tool schema", "Hide unauthorized tools") }}</text>
          <text x="16" y="94" class="fill-slate-500 dark:fill-slate-400" font-size="10.5">{{ t("提示词注入也绝无可能越权调用", "Enforce access in code") }}</text>
        </g>
        <g transform="translate(594, 22)">
          <rect width="256" height="112" rx="16" class="fill-white stroke-rose-500/60 dark:fill-[#0f172a]" stroke-width="1.5" />
          <text x="16" y="28" fill="#e11d48" font-size="10" font-family="monospace" font-weight="700">LAYER 3 · RUNTIME RECHECK</text>
          <text x="16" y="52" class="fill-slate-900 dark:fill-white" font-size="13.5" font-weight="700">{{ t("调用前后双次查库复检", "Recheck access") }}</text>
          <text x="16" y="75" class="fill-slate-500 dark:fill-slate-400" font-size="10.5">{{ t("执行中途撤权立刻 403 熔断", "Block revoked tools with 403") }}</text>
          <text x="16" y="94" class="fill-slate-500 dark:fill-slate-400" font-size="10.5">{{ t("自动校验参数契约并写入审计", "Validate input and log events") }}</text>
        </g>
      </svg>

      <!-- 6. ROLE MEMORY LIFECYCLE -->
      <svg
        v-else-if="type === 'memory-lifecycle'"
        viewBox="0 0 860 160"
        class="w-full min-w-[640px]"
      >
        <path d="M190,80 L224,80 M410,80 L444,80 M630,80 L664,80" fill="none" stroke="#0a84ff" stroke-width="2" class="bp-flow-line" />
        <g v-for="(s, i) in [
          { n: t('1. 闲置/热聊触发', '1. Idle or active chat'), t: t('增量读取消息', 'Read new messages'), d: t('闲置 60m 落盘 · 热聊 200 条暂存', '60 min idle or 200 messages'), c: '#0071e3' },
          { n: t('2. 85% 软目标反思', '2. Aim for 85%'), t: t('注入当前字数水位', 'Check current size'), d: t('默认 2000 字上限 · 可配 500–4000', '500–4,000 characters'), c: '#8b5cf6' },
          { n: t('3. 2 轮无日志纯压缩', '3. Retry twice'), t: t('防超限与游标保护', 'Compress the draft'), d: t('85% → 78% 精简 · over_limit 不丢消息', 'Keep cursor on overflow'), c: '#f59e0b' },
          { n: t('4. 护栏校验与落盘', '4. Validate and save'), t: t('不可变版本 + 缓存', 'Store versions'), d: t('[锁定] 硬保护 · 前缀冻结高缓存命中', 'Protect locked entries'), c: '#10b981' },
        ]" :key="s.n" :transform="`translate(${10 + i * 218}, 22)`">
          <rect width="186" height="116" rx="14" class="fill-white stroke-slate-200 dark:fill-[#0f172a] dark:stroke-white/12" stroke-width="1.3" />
          <text x="12" y="26" :fill="s.c" font-size="10" font-weight="700">{{ s.n }}</text>
          <text x="12" y="52" class="fill-slate-900 dark:fill-white" font-size="13" font-weight="700">{{ s.t }}</text>
          <text x="12" y="76" class="fill-slate-500 dark:fill-slate-400" font-size="10">{{ s.d.split(' · ')[0] }}</text>
          <text x="12" y="94" class="fill-slate-500 dark:fill-slate-400" font-size="10">{{ s.d.split(' · ')[1] }}</text>
        </g>
      </svg>

      <!-- 7. SECURITY BOUNDARY -->
      <svg
        v-else
        viewBox="0 0 860 155"
        class="w-full min-w-[640px]"
      >
        <path d="M268,78 L304,78 M560,78 L596,78" fill="none" stroke="#0a84ff" stroke-width="2" class="bp-flow-line" />
        <g transform="translate(10, 22)">
          <rect width="258" height="112" rx="16" class="fill-white stroke-[#0071e3] dark:fill-[#0f172a]" stroke-width="1.5" />
          <text x="16" y="28" fill="#0071e3" font-size="10" font-family="monospace" font-weight="700">AUTH GATE 1 · LOGIN</text>
          <text x="16" y="52" class="fill-slate-900 dark:fill-white" font-size="13.5" font-weight="700">{{ t("登录态（脱敏概览）", "Signed in") }}</text>
          <text x="16" y="76" class="fill-slate-500 dark:fill-slate-400" font-size="10.5">{{ t("只看运行状态、用量曲线与元数据", "Status, usage and metadata") }}</text>
          <text x="16" y="94" class="fill-slate-500 dark:fill-slate-400" font-size="10.5">{{ t("普通日志默认隐藏消息正文与凭据", "Redacted logs by default") }}</text>
        </g>
        <g transform="translate(304, 22)">
          <rect width="256" height="112" rx="16" class="fill-white stroke-amber-500/65 dark:fill-[#0f172a]" stroke-width="1.5" />
          <text x="16" y="28" fill="#d97706" font-size="10" font-family="monospace" font-weight="700">AUTH GATE 2 · STEP-UP</text>
          <text x="16" y="52" class="fill-slate-900 dark:fill-white" font-size="13.5" font-weight="700">{{ t("独立二次密码授权", "Second password") }}</text>
          <text x="16" y="76" class="fill-slate-500 dark:fill-slate-400" font-size="10.5">{{ t("改凭据 / 删数据 / 改授权 / 读记忆正文", "Secrets, policies and memory") }}</text>
          <text x="16" y="94" class="fill-slate-500 dark:fill-slate-400" font-size="10.5">{{ t("后端接口强校验，绝不只靠前端弹窗", "Verified by the server") }}</text>
        </g>
        <g transform="translate(596, 22)">
          <rect width="254" height="112" rx="16" class="fill-white stroke-emerald-500/60 dark:fill-[#0f172a]" stroke-width="1.5" />
          <text x="16" y="28" fill="#10b981" font-size="10" font-family="monospace" font-weight="700">VAULT &amp; AUDIT</text>
          <text x="16" y="52" class="fill-slate-900 dark:fill-white" font-size="13.5" font-weight="700">{{ t("加密落库 + 不可变审计", "Storage and audit") }}</text>
          <text x="16" y="76" class="fill-slate-500 dark:fill-slate-400" font-size="10.5">{{ t("SETTINGS_ENCRYPTION_KEY 加密凭据", "Encrypted credentials") }}</text>
          <text x="16" y="94" class="fill-slate-500 dark:fill-slate-400" font-size="10.5">{{ t("所有敏感读/写全量写入审计事件", "Log sensitive operations") }}</text>
        </g>
      </svg>
    </div>

    <figcaption
      v-if="caption"
      class="mt-3 text-center text-xs text-slate-500 dark:text-slate-400"
    >
      {{ caption }}
    </figcaption>
  </figure>
</template>
