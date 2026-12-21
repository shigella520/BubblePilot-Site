<script setup lang="ts">
import { computed, ref } from "vue";
import {
  BellRing,
  Brain,
  CheckCircle2,
  Film,
  Home,
  Mic,
  Radio,
  ShieldCheck,
  Terminal,
} from "lucide-vue-next";

interface ChatBubble {
  sender: string;
  role: "member" | "bot";
  time: string;
  tag?: string;
  text: string;
  linkCard?: {
    title: string;
    subtitle: string;
    badge: string;
  };
}

interface ScenarioItem {
  id: string;
  label: string;
  chatTitle: string;
  chatMeta: string;
  icon: "film" | "home" | "bell" | "radio" | "brain";
  headline: string;
  summary: string;
  bubbles: ChatBubble[];
  traces: {
    plugin: string;
    action: string;
    guardrail: string;
    latency: string;
  }[];
  privacyNote: string;
}

const scenarios: ScenarioItem[] = [
  {
    id: "media",
    label: "家庭影音库",
    chatTitle: "幸福小窝（家庭群）",
    chatMeta: "4 位家人 · iMessage",
    icon: "film",
    headline: "一句话查片、自动订阅，全家电视都能看",
    summary:
      "不用教家人打开 NAS 后台或记复杂网址。在家庭群随手发一句想看的电影，BubblePilot 自动查 Jellyfin 与 MoviePilot，没入库就直接建订阅，下好整理完再通知全家人。",
    bubbles: [
      {
        sender: "妈妈",
        role: "member",
        time: "19:42",
        tag: "语音消息 · 自动转写",
        text: "周末想看那部新上的科幻电影《星际远航》，家里客厅电视上有吗？",
      },
      {
        sender: "小泡（Bot）",
        role: "bot",
        time: "19:42",
        text: "刚查了家里的 Jellyfin 片库，暂时还没收录《星际远航》（2026）。我已经通过 MoviePilot 自动加入订阅队列，下载刮削完成后会自动出现在客厅电视里，到时候在群里通知你们！",
      },
      {
        sender: "爸爸",
        role: "member",
        time: "19:43",
        text: "顺便看看咱们追的那部科幻剧下到第几集了？",
      },
      {
        sender: "小泡（Bot）",
        role: "bot",
        time: "19:43",
        text: "《深空纪元》第一季 8 集已全部入库整理完毕，家里 NAS 媒体盘还剩 6.4 TB 空间，随时可以直接播。",
      },
    ],
    traces: [
      {
        plugin: "MoviePilot MCP",
        action: "mp_search_media → mp_add_subscribe",
        guardrail: "家庭群仅开放「只读 + 订阅」，高危删片工具物理不可见",
        latency: "1.4s",
      },
      {
        plugin: "语音转写节点",
        action: "自动识别语音附件并写入可检索归档",
        guardrail: "音频与正文仅保存在本地 PostgreSQL",
        latency: "0.9s",
      },
    ],
    privacyNote: "示例对话与片名均为虚构，真实权限在代码层按聊天作用域隔离。",
  },
  {
    id: "smarthome",
    label: "智能家居查控",
    chatTitle: "幸福小窝（家庭群）",
    chatMeta: "局域网 Home Assistant 直连",
    icon: "home",
    headline: "直连家里的 Home Assistant，数据不出内网",
    summary:
      "大厂云端 AI 摸不到你家局域网里的智能设备。BubblePilot 通过薄封装 Home Assistant 适配器直连内网，随时查温湿度、看空调灯光开关状态，并可用实体黑名单隔离敏感设备。",
    bubbles: [
      {
        sender: "林晓",
        role: "member",
        time: "08:35",
        text: "出门太急忘了看，卧室空调和书房主灯关了没？顺便看看客厅现在多少度？",
      },
      {
        sender: "小泡（Bot）",
        role: "bot",
        time: "08:35",
        text: "刚帮你查了家里实时状态：\n• 卧室空调：已关闭\n• 书房主灯：开启中（亮度 80%）\n• 客厅环境：温度 24.5°C，湿度 56%\n需要我帮你把书房主灯关掉吗？",
      },
      {
        sender: "林晓",
        role: "member",
        time: "08:36",
        text: "嗯，关掉书房灯吧，谢啦！",
      },
      {
        sender: "小泡（Bot）",
        role: "bot",
        time: "08:36",
        text: "已关闭书房主灯，状态已确认更新为 off。",
      },
    ],
    traces: [
      {
        plugin: "Home Assistant MCP",
        action: "ha_list_entities → ha_call_service(light.turn_off)",
        guardrail: "门锁、摄像头与离线冗余实体已列入适配器黑名单",
        latency: "0.6s",
      },
      {
        plugin: "本地内网通信",
        action: "Docker 内网直连 Home Assistant REST API",
        guardrail: "家庭设备 Token 加密存储，日志全程脱敏",
        latency: "LAN",
      },
    ],
    privacyNote: "支持为家庭群配「只读模式」或按实体黑名单精细过滤，避免误操作。",
  },
  {
    id: "schedule",
    label: "全家周期提醒",
    chatTitle: "幸福小窝（家庭群）",
    chatMeta: "自然语言定时调度",
    icon: "bell",
    headline: "一句话设好周期提醒，到点结合上下文准时播报",
    summary:
      "不是冷冰冰的闹钟文字，而是真正懂上下文的定时助手：每周五傍晚先查片库进度再提醒全家选片、每晚准点提醒长辈早点休息，修改或取消都只需在聊天里说一声。",
    bubbles: [
      {
        sender: "陈默",
        role: "member",
        time: "20:15",
        text: "以后每周五晚上 6 点提醒大家选周末家庭影院的片子，顺便先查一下片库里还没看完的剧集进度。",
      },
      {
        sender: "小泡（Bot）",
        role: "bot",
        time: "20:15",
        text: "安排好了！已建立周期任务：\n• 时间：每周五 18:00（Asia/Shanghai）\n• 动作：先读取家庭影音库观影进度，再在「幸福小窝」推送选片提醒。",
      },
      {
        sender: "小泡（Bot）",
        role: "bot",
        time: "周五 18:00",
        tag: "定时任务自动触发",
        text: "周末影院时间到！片库里《深空纪元》已全集入库，《星际远航》也刚刮削完成。昨晚看到第 3 集的纪录片还剩 2 集，今晚打算先看哪一部？",
      },
    ],
    traces: [
      {
        plugin: "Scheduled Tasks",
        action: "create_scheduled_task (weekly · Fri 18:00)",
        guardrail: "仅执行任务明确授权的只读查询工具，不越权",
        latency: "0.4s",
      },
      {
        plugin: "执行去重与幂等",
        action: "occurrence_number 唯一租约锁防重复播报",
        guardrail: "管理台随时可暂停、跳过下一次或修改时间",
        latency: "100% 幂等",
      },
    ],
    privacyNote: "支持单次、每日、每周、每月与自定义间隔，按聊天与工作流独立管理。",
  },
  {
    id: "digest",
    label: "每日电台日报",
    chatTitle: "周末徒步群（好友群）",
    chatMeta: "归档检索 + ParrotBox 语音分享页",
    icon: "radio",
    headline: "零点自动汇总全天群聊，生成带封面的语音电台日报",
    summary:
      "白天上班没空爬楼？BubblePilot 每晚零点自动统计全天热点话题、发言排行与待办事项，调用 ParrotBox 生成带封面图和普通话/粤语电台朗读的分享页，点开就能听完一天精华。",
    bubbles: [
      {
        sender: "小泡（Bot）",
        role: "bot",
        time: "00:02",
        tag: "每日 00:00 自动播报",
        text: "周末徒步群日报 · 12月20日\n今日速览：全天一共聊了 146 条，重头戏集中在晚上八点后，大家敲定了周六北山环线集合时间、对比了轻量化冲锋衣，还约好下周一起补看新片。",
        linkCard: {
          title: "周末徒步群日报 · 12月20日",
          subtitle: "附 AI 封面图与电台语音播报（03:18）· 点击收听",
          badge: "ParrotBox 分享页",
        },
      },
      {
        sender: "阿哲",
        role: "member",
        time: "08:12",
        text: "哈哈昨晚睡早了，上班路上听完语音日报直接跟上进度，太省心了！",
      },
    ],
    traces: [
      {
        plugin: "Archive Memory Tools",
        action: "count_chat_messages → query_chat_messages (分段热点覆盖)",
        guardrail: "自动过滤 Bot 历史播报，只统计真实成员发言",
        latency: "3.2s",
      },
      {
        plugin: "ParrotBox MCP",
        action: "create_share_page (cover=true, narration=true)",
        guardrail: "全链路超时与输出预算受控，失败自动降级纯文本",
        latency: "18.5s",
      },
    ],
    privacyNote: "支持自定义普通话、简体粤语电台播报口吻，每周五还能自动汇总 7 篇日报生成周报。",
  },
  {
    id: "memory",
    label: "长期记忆与沙箱",
    chatTitle: "周末徒步群（好友群）",
    chatMeta: "角色结构化记忆 + OpenSandbox",
    icon: "brain",
    headline: "越聊越懂群友偏好，还会看图跑 Python 出报表",
    summary:
      "群聊安静后在后台静默反思，沉淀成员长期偏好与未完结计划；家庭群与好友群记忆严格隔离，自带防起哄、防注入和管理员锁定保护。遇到数据分析还能在本地隔离沙箱里跑 Python 画图直接发回群里。",
    bubbles: [
      {
        sender: "林晓",
        role: "member",
        time: "14:20",
        tag: "附带 1 张路线海拔图",
        text: "帮我看看这张徒步海拔图累计爬升大概多少？顺便按大家平时习惯列个补给清单。",
      },
      {
        sender: "小泡（Bot）",
        role: "bot",
        time: "14:20",
        text: "刚看了海拔图并跑了个小脚本估算：\n• 全程 14.2 km，累计爬升约 780 m，中段 6–9 km 最陡。\n• 补给清单（已按群记忆里的习惯调整）：陈默不喝冰饮记得多带保温温水，阿哲对花生过敏避开坚果棒，其余每人备 1.5L 水 + 电解质粉。",
      },
    ],
    traces: [
      {
        plugin: "Role Structured Memory",
        action: "CHAT_MEMORY 前缀注入（高 Prompt Cache 命中率）",
        guardrail: "跨群记忆物理隔离；玩梗起哄自动拒写；支持 [锁定] 保护",
        latency: "0ms (前缀缓存)",
      },
      {
        plugin: "OpenSandbox MCP",
        action: "隔离容器内执行 Python 分析并回传结果",
        guardrail: "单次任务创建即销毁，零宿主机脚本执行风险",
        latency: "2.1s",
      },
    ],
    privacyNote: "记忆变更保留不可变版本历史与证据消息序号，后台支持 Diff 查看与一键回滚。",
  },
];

const activeId = ref<string>(scenarios[0]!.id);
const activeScenario = computed(
  () => scenarios.find((item) => item.id === activeId.value) ?? scenarios[0]!,
);

const iconMap = {
  film: Film,
  home: Home,
  bell: BellRing,
  radio: Radio,
  brain: Brain,
} as const;
</script>

<template>
  <div class="space-y-6">
    <!-- Tabs -->
    <div class="flex flex-wrap justify-center gap-2.5">
      <button
        v-for="item in scenarios"
        :key="item.id"
        type="button"
        class="inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all"
        :class="
          item.id === activeId
            ? 'border-sky-400/60 bg-sky-500/15 text-sky-600 shadow-sm shadow-sky-500/20 dark:text-sky-300'
            : 'border-slate-300/60 bg-white/50 text-slate-600 hover:border-sky-400/40 hover:text-slate-900 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300 dark:hover:text-white'
        "
        @click="activeId = item.id"
      >
        <component :is="iconMap[item.icon]" class="h-4 w-4" />
        <span>{{ item.label }}</span>
      </button>
    </div>

    <!-- Interactive Panel -->
    <div class="grid gap-6 lg:grid-cols-12">
      <!-- Left: iMessage Mockup -->
      <div class="bp-glass overflow-hidden rounded-3xl lg:col-span-7">
        <!-- macOS / iOS Messages Header -->
        <div
          class="flex items-center justify-between border-b border-slate-200/70 px-5 py-3.5 dark:border-white/10"
        >
          <div class="flex items-center gap-3">
            <div class="flex items-center gap-1.5">
              <span class="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
              <span class="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
              <span class="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
            </div>
            <div class="ml-1">
              <div class="text-sm font-semibold text-slate-900 dark:text-white">
                {{ activeScenario.chatTitle }}
              </div>
              <div class="text-xs text-slate-500 dark:text-slate-400">
                {{ activeScenario.chatMeta }}
              </div>
            </div>
          </div>
          <span
            class="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/12 px-2.5 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-300"
          >
            <span class="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            BlueBubbles 已连接
          </span>
        </div>

        <!-- Chat Bubbles -->
        <div class="space-y-4 p-5 sm:p-6">
          <div
            v-for="(bubble, idx) in activeScenario.bubbles"
            :key="`${activeScenario.id}-${idx}`"
            class="flex flex-col"
            :class="bubble.role === 'bot' ? 'items-start' : 'items-end'"
          >
            <div
              class="mb-1 flex items-center gap-2 px-1 text-xs text-slate-500 dark:text-slate-400"
            >
              <span class="font-medium">{{ bubble.sender }}</span>
              <span>{{ bubble.time }}</span>
              <span
                v-if="bubble.tag"
                class="inline-flex items-center gap-1 rounded-full bg-sky-500/12 px-2 py-0.5 text-[11px] text-sky-600 dark:text-sky-300"
              >
                <Mic v-if="bubble.tag.includes('语音')" class="h-3 w-3" />
                {{ bubble.tag }}
              </span>
            </div>

            <div
              class="max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line shadow-sm"
              :class="
                bubble.role === 'member'
                  ? 'rounded-tr-sm bg-[#0A84FF] text-white'
                  : 'rounded-tl-sm bg-slate-100 text-slate-800 dark:bg-slate-800/90 dark:text-slate-100'
              "
            >
              {{ bubble.text }}

              <div
                v-if="bubble.linkCard"
                class="mt-3 rounded-xl border border-slate-200/80 bg-white/90 p-3 dark:border-white/10 dark:bg-slate-900/80"
              >
                <div class="flex items-center justify-between gap-2">
                  <span
                    class="text-[11px] font-semibold tracking-wide text-sky-600 uppercase dark:text-sky-400"
                  >
                    {{ bubble.linkCard.badge }}
                  </span>
                  <Radio class="h-3.5 w-3.5 text-emerald-500" />
                </div>
                <div
                  class="mt-1 text-sm font-semibold text-slate-900 dark:text-white"
                >
                  {{ bubble.linkCard.title }}
                </div>
                <div class="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {{ bubble.linkCard.subtitle }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Right: Explanation & Execution Trace -->
      <div class="flex flex-col justify-between gap-5 lg:col-span-5">
        <div class="bp-glass rounded-3xl p-6">
          <div
            class="inline-flex items-center gap-2 rounded-full bg-sky-500/12 px-3 py-1 text-xs font-semibold text-sky-600 dark:text-sky-300"
          >
            <component :is="iconMap[activeScenario.icon]" class="h-3.5 w-3.5" />
            <span>典型真实场景（已脱敏）</span>
          </div>
          <h3
            class="mt-3 text-xl font-bold tracking-tight text-slate-900 dark:text-white"
          >
            {{ activeScenario.headline }}
          </h3>
          <p class="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {{ activeScenario.summary }}
          </p>

          <div class="mt-5 space-y-3">
            <div
              class="flex items-center gap-2 text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400"
            >
              <Terminal class="h-3.5 w-3.5" />
              <span>后台执行轨迹与安全护栏</span>
            </div>
            <div
              v-for="(trace, i) in activeScenario.traces"
              :key="i"
              class="rounded-2xl border border-slate-200/80 bg-white/70 p-3.5 dark:border-white/10 dark:bg-white/[0.03]"
            >
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs font-semibold text-slate-900 dark:text-white">
                  {{ trace.plugin }}
                </span>
                <span
                  class="rounded-md bg-emerald-500/12 px-2 py-0.5 font-mono text-[11px] text-emerald-600 dark:text-emerald-300"
                >
                  {{ trace.latency }}
                </span>
              </div>
              <div
                class="mt-1 font-mono text-xs text-sky-700 dark:text-sky-300"
              >
                {{ trace.action }}
              </div>
              <div
                class="mt-1.5 flex items-start gap-1.5 text-xs text-slate-600 dark:text-slate-400"
              >
                <ShieldCheck class="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                <span>{{ trace.guardrail }}</span>
              </div>
            </div>
          </div>
        </div>

        <div
          class="flex items-center gap-2.5 rounded-2xl border border-slate-200/80 bg-white/60 px-4 py-3 text-xs text-slate-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-400"
        >
          <CheckCircle2 class="h-4 w-4 shrink-0 text-sky-500" />
          <span>{{ activeScenario.privacyNote }}</span>
        </div>
      </div>
    </div>
  </div>
</template>
