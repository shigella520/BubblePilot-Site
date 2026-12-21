<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import { withBase } from "vitepress";
import {
  BellRing,
  Brain,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Film,
  Home,
  Mic,
  Play,
  Plus,
  Radio,
  ShieldCheck,
  Terminal,
  Video,
  Wifi,
} from "lucide-vue-next";

interface ChatBubble {
  sender: string;
  avatarText?: string;
  avatarBg?: string;
  role: "me" | "other" | "bot";
  timeDivider?: string;
  voice?: {
    duration: string;
    transcript: string;
  };
  photoChart?: {
    caption: string;
  };
  text?: string;
  delivered?: boolean;
  linkCard?: {
    title: string;
    subtitle: string;
    domain: string;
    duration: string;
  };
}

interface ScenarioItem {
  id: string;
  label: string;
  groupName: string;
  memberCount: string;
  avatars: { label: string; bg: string }[];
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
    groupName: "幸福小窝",
    memberCount: "4 位联系人",
    avatars: [
      { label: "妈", bg: "from-rose-400 to-pink-600" },
      { label: "爸", bg: "from-amber-400 to-orange-500" },
      { label: "泡", bg: "from-sky-400 to-blue-600" },
    ],
    icon: "film",
    headline: "一句话查片、自动订阅，全家电视都能看",
    summary:
      "不用教长辈打开 NAS 后台或记复杂网址。妈妈在 iMessage 家庭群随手发条语音，BubblePilot 自动查 Jellyfin 与 MoviePilot，没入库就直接加订阅，下载刮削完自动上客厅电视。",
    bubbles: [
      {
        sender: "妈妈",
        avatarText: "妈",
        avatarBg: "bg-rose-500",
        role: "other",
        timeDivider: "今天 19:42",
        voice: {
          duration: "0:06",
          transcript: "周末想看新上的科幻电影《星际远航》，家里电视上有吗？",
        },
      },
      {
        sender: "小泡",
        role: "bot",
        text: "刚查了家里的 Jellyfin 片库，暂时还没收录《星际远航》（2026）。已通过 MoviePilot 自动加入订阅队列，下好整理完会自动出现在客厅电视里，到时候通知你们！",
      },
      {
        sender: "我",
        role: "me",
        text: "顺便看看《深空纪元》第一季下齐了吗？",
        delivered: true,
      },
      {
        sender: "小泡",
        role: "bot",
        text: "《深空纪元》S1 共 8 集已全部入库整理完毕，NAS 影音盘剩余 6.4 TB，今晚就能直接播。",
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
        action: "ASR 自动识别语音附件并写入归档",
        guardrail: "音频与文本仅保存在自家 PostgreSQL",
        latency: "0.9s",
      },
    ],
    privacyNote: "示例对话与片名均为虚构，真实权限在代码层按聊天物理隔离。",
  },
  {
    id: "smarthome",
    label: "智能家居查控",
    groupName: "幸福小窝",
    memberCount: "4 位联系人",
    avatars: [
      { label: "晓", bg: "from-emerald-400 to-teal-600" },
      { label: "妈", bg: "from-rose-400 to-pink-600" },
      { label: "泡", bg: "from-sky-400 to-blue-600" },
    ],
    icon: "home",
    headline: "直连局域网 Home Assistant，数据不出内网",
    summary:
      "大厂云端 AI 摸不到你家内网的智能设备。BubblePilot 通过薄封装 Home Assistant 适配器直连局域网，随时查温湿度、看空调灯光开关，敏感设备写进黑名单物理隔离。",
    bubbles: [
      {
        sender: "我",
        role: "me",
        timeDivider: "今天 08:35",
        text: "出门太急忘了看，卧室空调和书房主灯关了没？客厅现在多少度？",
        delivered: true,
      },
      {
        sender: "小泡",
        role: "bot",
        text: "家里实时状态如下：\n• 卧室空调：已关闭\n• 书房主灯：开启中（亮度 80%）\n• 客厅环境：24.5°C / 湿度 56%\n需要我帮你把书房主灯关掉吗？",
      },
      {
        sender: "我",
        role: "me",
        text: "嗯，帮我关掉书房灯吧！",
        delivered: true,
      },
      {
        sender: "小泡",
        role: "bot",
        text: "已关闭书房主灯，设备状态已确认为 off。",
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
        plugin: "局域网内网直连",
        action: "Docker 内网调用 Home Assistant REST API",
        guardrail: "Token 加密落库，普通日志全程脱敏",
        latency: "12ms LAN",
      },
    ],
    privacyNote: "支持为家庭群配「只读模式」或按实体黑名单精细过滤，防误操作。",
  },
  {
    id: "schedule",
    label: "全家周期提醒",
    groupName: "幸福小窝",
    memberCount: "4 位联系人",
    avatars: [
      { label: "陈", bg: "from-indigo-400 to-violet-600" },
      { label: "妈", bg: "from-rose-400 to-pink-600" },
      { label: "泡", bg: "from-sky-400 to-blue-600" },
    ],
    icon: "bell",
    headline: "一句话设好周期提醒，到点结合上下文准时播报",
    summary:
      "不是只会发固定字句的死板闹钟：每周五傍晚先查家里片库观影进度再提醒全家选片、每晚准时提醒长辈早点休息，新增、改期或取消都在聊天里自然完成。",
    bubbles: [
      {
        sender: "我",
        role: "me",
        timeDivider: "周二 20:15",
        text: "每周五晚上 6 点提醒大家选周末家庭影院的片子，顺便报一下还没看完的剧集进度。",
        delivered: true,
      },
      {
        sender: "小泡",
        role: "bot",
        text: "安排好了！已建立周期任务：\n• 规则：每周五 18:00（北京时间）\n• 动作：先读取片库追剧进度，再推送周末选片提醒。",
      },
      {
        sender: "小泡",
        role: "bot",
        timeDivider: "周五 18:00 · 定时触发",
        text: "周末家庭影院时间到！《星际远航》已刚刮削入库，《深空纪元》已全集可看。上周看到第 3 集的纪录片还剩 2 集，今晚先看哪部？",
      },
    ],
    traces: [
      {
        plugin: "Scheduled Tasks",
        action: "create_scheduled_task (weekly · Fri 18:00)",
        guardrail: "到点仅调用任务明确要求的只读工具，绝不越权",
        latency: "0.4s",
      },
      {
        plugin: "执行租约幂等锁",
        action: "occurrence_number 唯一约束防重复播报",
        guardrail: "管理台随时可暂停、跳过下一次或修改时间",
        latency: "100% 幂等",
      },
    ],
    privacyNote: "支持单次、每日、每周、每月及自定义间隔，按聊天与工作流独立管理。",
  },
  {
    id: "digest",
    label: "每日电台日报",
    groupName: "周末徒步群",
    memberCount: "5 位联系人",
    avatars: [
      { label: "哲", bg: "from-cyan-400 to-sky-600" },
      { label: "晓", bg: "from-emerald-400 to-teal-600" },
      { label: "泡", bg: "from-sky-400 to-blue-600" },
    ],
    icon: "radio",
    headline: "零点自动汇总群聊精华，生成带封面和语音的电台日报",
    summary:
      "白天忙得没空爬楼？每晚零点自动统计全天热点话题、发言排行与待办事项，调用 ParrotBox 生成带 AI 封面图和普通话/粤语电台朗读的分享页，点开就能听完一天精华。",
    bubbles: [
      {
        sender: "小泡",
        role: "bot",
        timeDivider: "今天 00:02 · 每日日报",
        text: "周末徒步群日报 · 12月20日\n今日速览：全天倾咗 146 条，重头戏喺夜晚八点后，大家敲定咗周六北山环线集合时间，对比咗轻量化冲锋衣，仲约好下周补看新片。",
        linkCard: {
          title: "周末徒步群日报 · 12月20日",
          subtitle: "附 AI 封面图与粤语电台播报",
          domain: "parrotbox.local",
          duration: "03:18",
        },
      },
      {
        sender: "阿哲",
        avatarText: "哲",
        avatarBg: "bg-cyan-600",
        role: "other",
        text: "昨晚睡早了，今天上班路上听完语音日报直接跟上进度，太省心！",
      },
    ],
    traces: [
      {
        plugin: "Archive Memory Tools",
        action: "count_chat_messages → query_chat_messages (热点覆盖)",
        guardrail: "自动过滤 Bot 历史播报，只统计真人消息",
        latency: "3.2s",
      },
      {
        plugin: "ParrotBox MCP",
        action: "create_share_page (cover=true, narration=true)",
        guardrail: "失败自动降级纯文本，绝不丢播报",
        latency: "18.5s",
      },
    ],
    privacyNote: "支持自定义普通话、简体粤语电台播报口吻，每周五自动汇总 7 篇日报生成周报。",
  },
  {
    id: "memory",
    label: "长期记忆与沙箱",
    groupName: "周末徒步群",
    memberCount: "5 位联系人",
    avatars: [
      { label: "晓", bg: "from-emerald-400 to-teal-600" },
      { label: "陈", bg: "from-indigo-400 to-violet-600" },
      { label: "泡", bg: "from-sky-400 to-blue-600" },
    ],
    icon: "brain",
    headline: "看懂路线图、记得群友偏好，还能在沙箱跑 Python",
    summary:
      "支持原生多模态识图与语音转写，群聊安静后在后台静默沉淀成员偏好与跟进事项；家庭群与好友群记忆严格物理隔离。遇到复杂计算还可在本地隔离沙箱跑 Python 画图回传。",
    bubbles: [
      {
        sender: "林晓",
        avatarText: "晓",
        avatarBg: "bg-emerald-600",
        role: "other",
        timeDivider: "今天 14:20",
        photoChart: {
          caption: "北山环线海拔剖面图.png",
        },
      },
      {
        sender: "林晓",
        avatarText: "晓",
        avatarBg: "bg-emerald-600",
        role: "other",
        text: "帮我估算一下累计爬升，顺便按大家平时习惯列个补给清单～",
      },
      {
        sender: "小泡",
        role: "bot",
        text: "刚看图并在沙箱跑脚本估算完：\n• 全程 14.2 km，累计爬升约 780 m，6–9 km 段最陡。\n• 补给清单（已结合本群长期记忆）：陈默不喝冰饮记得多备温水，阿哲花生过敏避开坚果棒，其余每人 1.5L 水 + 电解质粉。",
      },
    ],
    traces: [
      {
        plugin: "Role Structured Memory",
        action: "CHAT_MEMORY 前缀注入（Prompt Cache 命中）",
        guardrail: "跨群记忆物理隔离；玩梗起哄自动拦截；支持 [锁定]",
        latency: "0ms Cache",
      },
      {
        plugin: "OpenSandbox MCP",
        action: "隔离容器执行 Python 脚本并清理环境",
        guardrail: "单次任务创建即销毁，零宿主机执行风险",
        latency: "2.1s",
      },
    ],
    privacyNote: "记忆变更保留不可变版本历史与证据消息序号，管理台随时可看 Diff 或一键回滚。",
  },
];

const activeIndex = ref(0);
const storyRefs = ref<HTMLElement[]>([]);
const mobileTrackRef = ref<HTMLElement | null>(null);

const activeScenario = computed(
  () => scenarios[activeIndex.value] ?? scenarios[0]!,
);

const iconMap = {
  film: Film,
  home: Home,
  bell: BellRing,
  radio: Radio,
  brain: Brain,
} as const;

function selectScene(idx: number, scrollIntoView = false) {
  const clamped = (idx + scenarios.length) % scenarios.length;
  activeIndex.value = clamped;

  // On mobile: smoothly snap the horizontal story deck (ZERO vertical jump!)
  if (mobileTrackRef.value && window.innerWidth < 1024) {
    mobileTrackRef.value.scrollTo({
      left: clamped * mobileTrackRef.value.clientWidth,
      behavior: "smooth",
    });
    return;
  }

  // On desktop: optionally scroll smoothly to the matching scrollytelling chapter
  if (scrollIntoView) {
    const target = storyRefs.value[clamped];
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }
}

let mobileRaf = 0;
function handleMobileTrackScroll() {
  if (mobileRaf) return;
  mobileRaf = requestAnimationFrame(() => {
    mobileRaf = 0;
    const el = mobileTrackRef.value;
    if (!el || el.clientWidth === 0) return;
    const idx = Math.round(el.scrollLeft / el.clientWidth);
    if (idx >= 0 && idx < scenarios.length && idx !== activeIndex.value) {
      activeIndex.value = idx;
    }
  });
}

let storyObserver: IntersectionObserver | null = null;
let scrollSceneRaf = 0;

function syncClosestSceneOnDesktop() {
  if (window.innerWidth < 1024) return;
  const centerY = window.innerHeight * 0.45;
  let bestIdx = activeIndex.value;
  let bestDist = Number.POSITIVE_INFINITY;
  storyRefs.value.forEach((el, idx) => {
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > window.innerHeight) return;
    const mid = rect.top + rect.height / 2;
    const dist = Math.abs(mid - centerY);
    if (dist < bestDist) {
      bestDist = dist;
      bestIdx = idx;
    }
  });
  if (bestIdx !== activeIndex.value) {
    activeIndex.value = bestIdx;
  }
}

function handleWindowScrollForScenes() {
  if (scrollSceneRaf) return;
  scrollSceneRaf = requestAnimationFrame(() => {
    scrollSceneRaf = 0;
    syncClosestSceneOnDesktop();
  });
}

onMounted(() => {
  window.addEventListener("scroll", handleWindowScrollForScenes, { passive: true });
  if (typeof IntersectionObserver !== "undefined") {
    storyObserver = new IntersectionObserver(
      () => {
        syncClosestSceneOnDesktop();
      },
      {
        rootMargin: "-35% 0px -35% 0px",
        threshold: 0.05,
      },
    );

    for (const el of storyRefs.value) {
      if (el) storyObserver.observe(el);
    }
  }
});

onBeforeUnmount(() => {
  storyObserver?.disconnect();
  window.removeEventListener("scroll", handleWindowScrollForScenes);
  if (mobileRaf) cancelAnimationFrame(mobileRaf);
  if (scrollSceneRaf) cancelAnimationFrame(scrollSceneRaf);
});
</script>

<template>
  <div class="space-y-8">
    <!-- Single-row Scrollable Pill Navigation (No uneven wrapping on iPhone) -->
    <div
      class="no-scrollbar flex items-center justify-start gap-2 overflow-x-auto pb-1 lg:justify-center"
    >
      <button
        v-for="(item, idx) in scenarios"
        :key="item.id"
        type="button"
        class="bp-tab-pill"
        :class="{ 'is-active': idx === activeIndex }"
        @click="selectScene(idx, true)"
      >
        <component :is="iconMap[item.icon]" class="h-4 w-4" />
        <span>{{ item.label }}</span>
      </button>
    </div>

    <!-- ============================================================
         APPLE STICKY SCROLLYTELLING STAGE
         Desktop: Sticky Pinned iPhone (left) + Vertical Scroll Chapters (right)
         Mobile:  Fixed-Height iPhone + Horizontal Scroll-Snap Deck (Zero Jump!)
         ============================================================ -->
    <div class="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
      <!-- LEFT: Pinned Sticky Titanium iPhone 16 Pro (Light & Dark iOS 18 iMessage!) -->
      <div class="flex justify-center lg:sticky lg:top-24 lg:col-span-5">
        <div
          class="relative w-full max-w-[382px] rounded-[50px] bg-gradient-to-b from-slate-300 via-slate-400 to-slate-300 p-[3px] shadow-[0_32px_80px_-20px_rgba(15,23,42,0.22)] dark:from-slate-600 dark:via-slate-800 dark:to-slate-700 dark:shadow-[0_32px_90px_-18px_rgba(0,0,0,0.85)]"
        >
          <!-- Hardware Side Buttons -->
          <span
            class="absolute top-28 -left-[3px] h-10 w-[3px] rounded-l bg-slate-400/80 dark:bg-slate-500/80"
          />
          <span
            class="absolute top-44 -left-[3px] h-10 w-[3px] rounded-l bg-slate-400/80 dark:bg-slate-500/80"
          />
          <span
            class="absolute top-36 -right-[3px] h-14 w-[3px] rounded-r bg-slate-400/80 dark:bg-slate-500/80"
          />

          <!-- Inner Display Bezel -->
          <div class="relative overflow-hidden rounded-[47px] bg-[#141416] p-[9px]">
            <!-- iOS 18 Adaptive Screen (Light White in Day / Pure Black in Night) -->
            <div
              class="flex h-[600px] flex-col overflow-hidden rounded-[38px] bg-[var(--imsg-canvas)] text-[var(--imsg-in-text)] transition-colors duration-300 sm:h-[660px]"
            >
              <!-- iOS Status Bar + Dynamic Island -->
              <div
                class="relative flex items-center justify-between bg-[var(--imsg-chrome)] px-6 pt-3 pb-2 text-[12px] font-semibold backdrop-blur-xl"
              >
                <span>9:41</span>
                <div
                  class="absolute top-2.5 left-1/2 flex h-[24px] w-[96px] -translate-x-1/2 items-center justify-end rounded-full bg-black px-2.5 ring-1 ring-black/20 dark:ring-white/10"
                >
                  <span class="h-2.5 w-2.5 rounded-full bg-slate-900 ring-1 ring-sky-500/30" />
                </div>
                <div class="flex items-center gap-1.5">
                  <span class="text-[10px] font-bold tracking-tight">5G</span>
                  <Wifi class="h-3.5 w-3.5" />
                  <span
                    class="inline-flex h-[11px] w-[22px] items-center rounded-[3px] border border-current/50 p-[1.5px]"
                  >
                    <span class="h-full w-[82%] rounded-[1.5px] bg-emerald-500" />
                  </span>
                </div>
              </div>

              <!-- iMessage Group Nav Header -->
              <div
                class="flex items-center justify-between border-b border-[var(--imsg-border)] bg-[var(--imsg-chrome)] px-3 pt-1 pb-2.5 backdrop-blur-xl"
              >
                <div class="flex items-center gap-0.5 text-[#0A84FF]">
                  <ChevronLeft class="h-6 w-6" />
                  <span
                    class="rounded-full bg-[#0A84FF] px-1.5 py-0.5 text-[10px] font-bold text-white"
                  >
                    3
                  </span>
                </div>

                <div class="flex flex-col items-center">
                  <div class="flex -space-x-2">
                    <div
                      v-for="av in activeScenario.avatars"
                      :key="av.label"
                      class="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br text-[11px] font-bold text-white ring-2 ring-[var(--imsg-canvas)]"
                      :class="av.bg"
                    >
                      {{ av.label }}
                    </div>
                  </div>
                  <div class="mt-1 flex items-center gap-0.5 text-[12px] font-semibold">
                    <span>{{ activeScenario.groupName }}</span>
                    <ChevronRight class="h-3 w-3 opacity-50" />
                  </div>
                  <div class="text-[10px] text-[var(--imsg-muted)]">
                    {{ activeScenario.memberCount }} · iMessage
                  </div>
                </div>

                <div class="flex h-8 w-8 items-center justify-center text-[#0A84FF]">
                  <Video class="h-5 w-5" />
                </div>
              </div>

              <!-- iMessage Conversation Thread (Fixed Height Container, Smooth Pop-in) -->
              <div
                :key="activeScenario.id"
                class="flex-1 space-y-2 overflow-y-auto px-3.5 py-3 text-[12.5px] leading-[1.45]"
              >
                <template
                  v-for="(msg, idx) in activeScenario.bubbles"
                  :key="`${activeScenario.id}-${idx}`"
                >
                  <div
                    v-if="msg.timeDivider"
                    class="py-1 text-center text-[10.5px] font-medium text-[var(--imsg-muted)]"
                  >
                    {{ msg.timeDivider }}
                  </div>

                  <!-- Outgoing Apple iMessage Blue Bubble -->
                  <div
                    v-if="msg.role === 'me'"
                    class="bp-bubble-enter flex flex-col items-end"
                    :style="{ animationDelay: `${idx * 75}ms` }"
                  >
                    <div
                      class="imsg-tail-out max-w-[82%] rounded-[20px] bg-[#0A84FF] px-3.5 py-2 text-white whitespace-pre-line"
                    >
                      {{ msg.text }}
                    </div>
                    <span
                      v-if="msg.delivered"
                      class="mt-1 pr-1 text-[10px] font-medium text-[var(--imsg-muted)]"
                    >
                      已送达
                    </span>
                  </div>

                  <!-- Incoming Member or Bot Bubble -->
                  <div
                    v-else
                    class="bp-bubble-enter flex items-end gap-2"
                    :style="{ animationDelay: `${idx * 75}ms` }"
                  >
                    <img
                      v-if="msg.role === 'bot'"
                      :src="withBase('/bubblepilot-icon.png')"
                      alt="Bot"
                      class="h-6 w-6 shrink-0 rounded-full object-cover ring-1 ring-black/10 dark:ring-white/15"
                    />
                    <div
                      v-else
                      class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white"
                      :class="msg.avatarBg || 'bg-slate-500'"
                    >
                      {{ msg.avatarText || msg.sender.slice(0, 1) }}
                    </div>

                    <div class="flex max-w-[82%] flex-col items-start">
                      <span class="mb-0.5 pl-2.5 text-[10.5px] text-[var(--imsg-muted)]">
                        {{ msg.sender }}
                      </span>

                      <!-- Voice Message Bubble -->
                      <div v-if="msg.voice" class="w-full space-y-1.5">
                        <div
                          class="imsg-tail-in flex items-center gap-2.5 rounded-[20px] bg-[var(--imsg-in-bg)] px-3 py-2 text-[var(--imsg-in-text)]"
                        >
                          <span
                            class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0A84FF]"
                          >
                            <Play class="h-3 w-3 fill-white text-white" />
                          </span>
                          <div class="flex flex-1 items-center gap-[2.5px]">
                            <span
                              v-for="(h, bi) in [6, 12, 16, 9, 18, 14, 8, 15, 19, 11, 7, 14, 17, 10, 6, 13, 9, 5]"
                              :key="bi"
                              class="w-[2.5px] rounded-full bg-current opacity-65"
                              :style="{ height: `${h}px` }"
                            />
                          </div>
                          <span class="font-mono text-[11px] opacity-75">
                            {{ msg.voice.duration }}
                          </span>
                        </div>
                        <div
                          class="rounded-2xl border border-[var(--imsg-border)] bg-slate-100/80 px-3 py-1.5 text-[11.5px] text-slate-700 dark:bg-white/[0.04] dark:text-slate-300"
                        >
                          <span
                            class="mr-1 inline-flex items-center gap-0.5 text-[10px] font-semibold text-[#0071e3] dark:text-sky-400"
                          >
                            <Mic class="h-2.5 w-2.5" />语音转写：
                          </span>
                          “{{ msg.voice.transcript }}”
                        </div>
                      </div>

                      <!-- Photo Elevation Chart Bubble -->
                      <div
                        v-else-if="msg.photoChart"
                        class="overflow-hidden rounded-2xl border border-[var(--imsg-border)] bg-slate-100 dark:bg-[#181c28]"
                      >
                        <div class="p-2.5">
                          <svg viewBox="0 0 200 72" class="h-20 w-48">
                            <defs>
                              <linearGradient id="imsgElevAdaptive" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stop-color="#10b981" stop-opacity="0.45" />
                                <stop offset="100%" stop-color="#10b981" stop-opacity="0.05" />
                              </linearGradient>
                            </defs>
                            <path
                              d="M0,62 C25,58 45,42 75,38 C105,34 125,14 150,16 C175,18 188,46 200,56 L200,72 L0,72 Z"
                              fill="url(#imsgElevAdaptive)"
                            />
                            <path
                              d="M0,62 C25,58 45,42 75,38 C105,34 125,14 150,16 C175,18 188,46 200,56"
                              fill="none"
                              stroke="#10b981"
                              stroke-width="2"
                            />
                          </svg>
                        </div>
                        <div
                          class="bg-slate-200/70 px-3 py-1.5 text-[11px] text-slate-700 dark:bg-black/40 dark:text-slate-300"
                        >
                          {{ msg.photoChart.caption }}
                        </div>
                      </div>

                      <!-- Standard Text + Optional Rich Link Card -->
                      <div
                        v-else
                        class="imsg-tail-in rounded-[20px] bg-[var(--imsg-in-bg)] px-3.5 py-2 text-[var(--imsg-in-text)] whitespace-pre-line"
                      >
                        {{ msg.text }}

                        <div
                          v-if="msg.linkCard"
                          class="mt-2.5 overflow-hidden rounded-2xl border border-[var(--imsg-border)] bg-white shadow-xs dark:bg-[#1c1c1e]"
                        >
                          <div
                            class="flex items-center justify-between bg-gradient-to-r from-[#0071e3] via-indigo-500 to-emerald-500 px-3 py-2 text-white"
                          >
                            <div class="flex items-center gap-2">
                              <span
                                class="flex h-6 w-6 items-center justify-center rounded-full bg-white/20 backdrop-blur"
                              >
                                <Play class="h-3 w-3 fill-white text-white" />
                              </span>
                              <span class="text-[11px] font-semibold">电台语音播报</span>
                            </div>
                            <span class="rounded bg-black/25 px-1.5 py-0.5 font-mono text-[10px]">
                              {{ msg.linkCard.duration }}
                            </span>
                          </div>
                          <div class="px-3 py-2">
                            <div class="text-[12px] font-semibold text-slate-900 dark:text-white">
                              {{ msg.linkCard.title }}
                            </div>
                            <div class="mt-0.5 text-[10.5px] text-slate-500 dark:text-slate-400">
                              {{ msg.linkCard.subtitle }} · {{ msg.linkCard.domain }}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </template>
              </div>

              <!-- iOS Bottom Composer Bar -->
              <div
                class="border-t border-[var(--imsg-border)] bg-[var(--imsg-chrome)] px-3 pt-2.5 pb-2 backdrop-blur-xl"
              >
                <div class="flex items-center gap-2">
                  <span
                    class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-200 text-slate-600 dark:bg-[#2c2c2e] dark:text-slate-300"
                  >
                    <Plus class="h-4 w-4" />
                  </span>
                  <div
                    class="flex flex-1 items-center justify-between rounded-full border border-[var(--imsg-border)] bg-[var(--imsg-canvas)] px-3.5 py-1.5 text-[12px] text-[var(--imsg-muted)]"
                  >
                    <span>iMessage 信息</span>
                    <Mic class="h-3.5 w-3.5 opacity-70" />
                  </div>
                </div>
                <div
                  class="mx-auto mt-2.5 h-1 w-28 rounded-full bg-slate-900/75 dark:bg-white/75"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- RIGHT (DESKTOP): Apple Vertical Scrollytelling Chapters -->
      <div class="hidden space-y-6 lg:col-span-7 lg:block">
        <div
          v-for="(item, idx) in scenarios"
          :key="item.id"
          :ref="(el) => { if (el) storyRefs[idx] = el as HTMLElement; }"
          :data-scene-idx="idx"
          class="bp-card cursor-pointer rounded-3xl p-6 transition-all duration-300 sm:p-7"
          :class="
            idx === activeIndex
              ? 'border-[#0071e3]/50 opacity-100 ring-1 ring-[#0071e3]/25 dark:border-sky-400/50 dark:ring-sky-400/20'
              : 'opacity-50 hover:opacity-80'
          "
          @click="selectScene(idx, false)"
        >
          <div class="flex items-center justify-between gap-3">
            <span
              class="inline-flex items-center gap-1.5 rounded-full bg-sky-500/12 px-3 py-1 text-xs font-semibold text-[#0071e3] dark:text-sky-300"
            >
              <component :is="iconMap[item.icon]" class="h-3.5 w-3.5" />
              <span>场景 0{{ idx + 1 }} / 0{{ scenarios.length }}</span>
            </span>
            <span class="font-mono text-xs text-slate-500 dark:text-slate-400">
              {{ item.groupName }}
            </span>
          </div>

          <h3 class="bp-card-h3 mt-4 !text-xl text-slate-900 dark:text-white">
            {{ item.headline }}
          </h3>
          <p class="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {{ item.summary }}
          </p>

          <div class="mt-5 grid gap-3 sm:grid-cols-2">
            <div
              v-for="(trace, ti) in item.traces"
              :key="ti"
              class="rounded-2xl border border-slate-200/80 bg-[#f8f9fc] p-3.5 dark:border-white/10 dark:bg-white/[0.03]"
            >
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs font-bold text-slate-900 dark:text-white">
                  {{ trace.plugin }}
                </span>
                <span
                  class="rounded-md bg-emerald-500/12 px-2 py-0.5 font-mono text-[10.5px] font-semibold text-emerald-700 dark:text-emerald-300"
                >
                  {{ trace.latency }}
                </span>
              </div>
              <div class="mt-1 font-mono text-[11px] text-[#0071e3] dark:text-sky-300">
                {{ trace.action }}
              </div>
              <div class="mt-1.5 flex items-start gap-1.5 text-[11.5px] text-slate-600 dark:text-slate-400">
                <ShieldCheck class="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                <span>{{ trace.guardrail }}</span>
              </div>
            </div>
          </div>

          <div class="mt-4 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <CheckCircle2 class="h-3.5 w-3.5 shrink-0 text-[#0071e3] dark:text-sky-400" />
            <span>{{ item.privacyNote }}</span>
          </div>
        </div>
      </div>

      <!-- MOBILE (< lg): Uniform Fixed-Height Horizontal Swipe Snap Deck (ZERO Jump on iPhone!) -->
      <div class="lg:hidden">
        <div
          ref="mobileTrackRef"
          class="bp-snap-track rounded-3xl"
          @scroll="handleMobileTrackScroll"
        >
          <div
            v-for="(item, idx) in scenarios"
            :key="item.id"
            class="bp-snap-slide px-0.5"
          >
            <div class="bp-card flex h-[310px] flex-col justify-between overflow-y-auto rounded-3xl p-5">
              <div>
                <div class="flex items-center justify-between gap-2">
                  <span
                    class="inline-flex items-center gap-1.5 rounded-full bg-sky-500/12 px-2.5 py-0.5 text-xs font-semibold text-[#0071e3] dark:text-sky-300"
                  >
                    <component :is="iconMap[item.icon]" class="h-3.5 w-3.5" />
                    <span>0{{ idx + 1 }} / 0{{ scenarios.length }}</span>
                  </span>
                  <span class="text-[11px] text-slate-400">左右滑动切换场景</span>
                </div>
                <h3 class="bp-card-h3 mt-3 text-slate-900 dark:text-white">
                  {{ item.headline }}
                </h3>
                <p class="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {{ item.summary }}
                </p>
              </div>

              <div class="mt-3 space-y-2">
                <div
                  class="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400"
                >
                  <Terminal class="h-3 w-3" />
                  <span>{{ item.traces[0]?.plugin }} · {{ item.traces[0]?.latency }}</span>
                </div>
                <div
                  class="rounded-xl border border-slate-200/80 bg-[#f8f9fc] px-3 py-2 text-[11px] text-slate-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300"
                >
                  <div class="font-mono text-[#0071e3] dark:text-sky-300">
                    {{ item.traces[0]?.action }}
                  </div>
                  <div class="mt-1 flex items-center gap-1">
                    <ShieldCheck class="h-3 w-3 shrink-0 text-emerald-500" />
                    <span>{{ item.traces[0]?.guardrail }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Mobile Swipe Dot Bar -->
        <div class="mt-4 flex items-center justify-center gap-2">
          <button
            v-for="(s, idx) in scenarios"
            :key="s.id"
            type="button"
            class="h-2 cursor-pointer rounded-full transition-all"
            :class="
              idx === activeIndex
                ? 'w-6 bg-[#0071e3] dark:bg-sky-400'
                : 'w-2 bg-slate-300 dark:bg-white/20'
            "
            :aria-label="s.label"
            @click="selectScene(idx, false)"
          />
        </div>
      </div>
    </div>
  </div>
</template>
