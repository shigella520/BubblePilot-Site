<script setup lang="ts">
import { useLocale } from "../composables/useLocale";
import { computed, onBeforeUnmount, ref } from "vue";
import { withBase } from "vitepress";
import {
  ArrowRight, ArrowUpRight, Box, Check, ChevronDown, Copy, Film,
  Flame, House, Image, Plus, Radio,
} from "lucide-vue-next";
import { useScrollReveal } from "../composables/useScrollReveal";
import LakeHero from "./LakeHero.vue";
import ArchitectureAndCharts from "./ArchitectureAndCharts.vue";
import DashboardCarousel from "./DashboardCarousel.vue";
import PermissionMatrixPreview from "./PermissionMatrixPreview.vue";
import ScenarioShowcase from "./ScenarioShowcase.vue";

const { t, localPath } = useLocale();

const { scrollProgress } = useScrollReveal(".bp-home-root");

const plugins = computed(() => [
  { name: "Home Assistant", action: t("查询家电", "Check devices"), icon: House, color: "#098dc2", path: t("smart-home-and-media#_1-home-assistant-智能家居", "smart-home-and-media#home-assistant") },
  { name: "MoviePilot", action: t("订阅影片", "Request movies"), icon: Film, color: "#6957dc", path: t("smart-home-and-media#_2-moviepilot-私人影音库", "smart-home-and-media#moviepilot") },
  { name: "ParrotBox", action: t("生成语音日报", "Audio recaps"), icon: Radio, color: "#d93e6f", path: t("advanced-plugins#_3-parrotbox-封面与电台语音分享页", "advanced-plugins#parrotbox") },
  { name: "OpenSandbox", action: t("运行 Python", "Run Python"), icon: Box, color: "#18877b", path: t("advanced-plugins#_1-opensandbox-隔离代码沙箱-进阶", "advanced-plugins#opensandbox") },
  { name: "Image Gen", action: t("生成图片", "Create images"), icon: Image, color: "#3270de", path: t("advanced-plugins#_2-image-gen-独立生图插件", "advanced-plugins#image-gen") },
  { name: "Firecrawl", action: t("抓取网页", "Read pages"), icon: Flame, color: "#df672d", path: t("advanced-plugins#_4-firecrawl-远程网页抓取-最简免容器", "advanced-plugins#firecrawl") },
]);

const questions = computed(() => [
  {
    title: t("家人需要再装一个 App 吗？", "Does my family need another app?"),
    text: t("家人可以直接用 iPhone、iPad 或 Mac 的「信息」发文字、语音和图片。由管理员把接入 BlueBubbles 的账号加入群聊，在后台开启监听并绑定工作流。", "No. Everyone uses Messages on their iPhone, iPad or Mac. Add the BlueBubbles account to the chat, then enable monitoring and a workflow for that chat."),
    link: "bluebubbles", more: t("接入 iMessage", "Connect iMessage"),
  },
  {
    title: t("可以直接用粤语发语音吗？", "Can I send a voice note in Cantonese?"),
    text: t("可以。你先接好支持粤语的语音转写服务，给家庭群配置好助手和工具。家人在 iMessage 里发语音，小泡就能在原群里用文字回复。语音识别效果取决于你选用的服务。", "Yes. Set up a transcription service that supports Cantonese and connect it to your family chat workflow. Anyone in the chat can send a voice note in Messages and get a text reply there. Accuracy depends on the service you choose."),
    link: "bluebubbles", more: t("接入家庭群", "Connect your family chat"),
  },
  {
    title: t("部署在家里，聊天内容还会发到外部吗？", "What leaves my server?"),
    text: t("归档和执行记录保存在你管理的 PostgreSQL 中。调用外部模型、转写或分享服务时，相关消息和附件可能发给服务商。请按需要选择服务，部署后也要定期备份、升级和检查访问权限。", "Your PostgreSQL database stores the archive and run history. External models, transcription providers and publishing services may receive messages or attachments. Check access, updates and backups regularly."),
    link: "security-and-privacy", more: t("了解数据边界", "Review data access"),
  },
  {
    title: t("能让小泡只在某个群里记住约定吗？", "Can a plan stay in one group?"),
    text: t("可以。群聊记忆按聊天分开保存，适合记录成员偏好和长期约定。管理员可以检查内容、锁定重要条目，也能回到之前的版本。", "Yes. Each chat has its own notes for preferences and plans. Admins can review entries, lock important details and restore earlier versions."),
    link: "memory-and-schedules", more: t("配置角色记忆", "Set up memory"),
  },
  {
    title: t("第一次部署需要准备什么？", "What do I need to get started?"),
    text: t("准备一台运行 BlueBubbles 的 Mac，一台可以运行 Docker Compose 的 NAS 或 Linux 服务器，以及可用的模型服务。建议先用一个测试聊天跑通收发，再逐个启用插件。", "A Mac running BlueBubbles and a Docker host such as a NAS or Linux server. Test a fixed reply first. Connect a model for AI replies and add plugins as needed."),
    link: "quickstart", more: t("查看部署清单", "Check requirements"),
  },
]);

const copyState = ref<"idle" | "copied" | "manual">("idle");
const copyLabel = computed(() => ({
  idle: t("复制", "Copy"),
  copied: t("已复制", "Copied"),
  manual: t("请手动复制", "Copy manually"),
})[copyState.value]);
const snippet = `git clone https://github.com/shigella520/BubblePilot.git
cd BubblePilot
cp .env.example .env`;
let timer: ReturnType<typeof setTimeout>;
async function copySnippet() {
  clearTimeout(timer);
  try {
    await navigator.clipboard.writeText(snippet);
    copyState.value = "copied";
  } catch {
    copyState.value = "manual";
  }
  timer = setTimeout(() => { copyState.value = "idle"; }, 2300);
}
onBeforeUnmount(() => clearTimeout(timer));
</script>

<template>
  <div class="bp-home-root">
    <div class="reading-line" aria-hidden="true" :style="{ transform: 'scaleX(' + scrollProgress + ')' }" />
    <LakeHero />

    <section id="scenarios" class="chapter">
      <header class="heading bp-reveal">
        <div><span>{{ t("使用场景", "Demos") }}</span><h2>{{ t("和小泡聊聊看", "Five chats, five workflows") }}</h2></div>
        <p><span class="scene-hint">{{ t("向下滚动", "Scroll") }}</span><span class="swipe-hint">{{ t("左右滑动", "Swipe") }}</span>{{ t("，从五段示例对话里，", " through five sample chats ") }}<br />{{ t("看看一句话背后发生了什么。", "to see what happens behind each reply.") }}</p>
      </header>
      <ScenarioShowcase />
    </section>

    <section id="why-bubblepilot" class="chapter">
      <header class="heading bp-reveal">
        <div><span>{{ t("管理控制台", "Admin console") }}</span><h2>{{ t("家人发消息，你定规则", "Your chat, your rules") }}</h2></div>
        <p>{{ t("编排工作流，查看每次回复的过程，", "Build workflows, trace a reply ") }}<br />{{ t("也能随时调整记忆与权限。", "and edit memory and permissions.") }}</p>
      </header>
      <div class="console-frame bp-reveal">
        <DashboardCarousel />
      </div>
      <details class="architecture">
        <summary>{{ t("一条消息怎样变成回复？", "How does a reply work?") }}<span>{{ t("查看流程与示例指标", "See the steps and sample metrics") }}<ChevronDown /></span></summary>
        <ArchitectureAndCharts />
      </details>
    </section>

    <section id="permissions" class="chapter">
      <header class="heading bp-reveal">
        <div><span>{{ t("插件与权限", "Plugins and permissions") }}</span><h2>{{ t("接入你在用的服务", "Connect your services") }}</h2></div>
        <p>{{ t("点开图标，查看对应的配置教程。", "Pick a service for setup instructions. ") }}<br />{{ t("每个聊天可以有自己的授权范围。", "Choose who gets access in each chat.") }}</p>
      </header>
      <div class="apps bp-reveal">
        <a v-for="item in plugins" :key="item.name" :href="localPath('/guide/' + item.path)" :style="{ '--color': item.color }">
          <span><component :is="item.icon" /></span>
          <strong>{{ item.name }}</strong>
          <small>{{ item.action }} <ArrowUpRight /></small>
        </a>
      </div>
      <div class="bp-reveal"><PermissionMatrixPreview /></div>
    </section>

    <section class="chapter questions bp-reveal">
      <div class="heading"><div><span>{{ t("常见问题", "FAQ") }}</span><h2>{{ t("开始之前", "Before you start") }}</h2></div></div>
      <div>
        <details v-for="question in questions" :key="question.title">
          <summary>{{ question.title }}<Plus /></summary>
          <p>{{ question.text }}</p>
          <a :href="localPath('/guide/' + question.link)">{{ question.more }} <ArrowRight /></a>
        </details>
      </div>
    </section>

    <section class="outro">
      <img :src="withBase('/night.webp')" loading="lazy" alt="" />
      <div class="chapter">
        <div>
          <h2>{{ t("让小泡加入家庭群", "Add BubblePilot to a family chat") }}</h2>
          <p>{{ t("从第一条 iMessage 开始。部署指南里也准备了", "Start with a test message. The guide includes ") }}<br class="wide" />{{ t("可以直接复制给 AI 助手的配置提示词。", "a setup prompt for your coding assistant.") }}</p>
          <a :href="localPath('/guide/quickstart')">{{ t("打开部署指南", "Open the setup guide") }} <ArrowRight /></a>
        </div>
        <div class="terminal">
          <div>
            <span>{{ t("01   初始化项目", "01   Set up the project") }}</span>
            <button type="button" @click="copySnippet" aria-live="polite">
              <Check v-if="copyState === 'copied'" /><Copy v-else />{{ copyLabel }}
            </button>
          </div>
          <pre><code>{{ snippet }}</code></pre>
          <p>{{ t("下一步，按指南填写 .env 并启动 Docker Compose。", "Next, fill in .env and start Docker Compose.") }}</p>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.reading-line { position: fixed; inset: 0 0 auto; height: 2px; z-index: 60; background: #1581ed; pointer-events: none; transform-origin: left; }
.chapter { max-width: 1160px; margin: auto; padding: clamp(64px, 8vw, 130px) 32px 0; }
.heading, summary, .terminal > div { display: flex; justify-content: space-between; }
.heading { margin-bottom: 42px; gap: 24px; align-items: end; }
.heading > div > span { display: block; margin-bottom: 13px; color: var(--vp-c-brand-1); font-size: 16px; font-weight: 650; }
h2 { margin: 0; font-size: clamp(36px, 3.6vw, 55px); font-weight: 740; line-height: 1.18; letter-spacing: -.038em; text-wrap: balance; }
.heading p, .questions p, .outro p { color: var(--bp-text-muted); line-height: 1.8; font-size: 16px; }
#scenarios .heading { margin-bottom: 20px; }
.console-frame {
  padding: clamp(20px, 3vw, 40px);
  border-radius: 36px;
  background: radial-gradient(ellipse at 90% 8%, #f1e7ff, transparent 45%), linear-gradient(125deg,#d7ecff,#b2c8f5 55%,#d2e3ff);
}
.dark .console-frame { background: linear-gradient(125deg,#182a48,#283c63 55%,#25244b); }
summary { cursor: pointer; list-style: none; font-size: 18px; font-weight: 600; align-items: center; gap: 18px; padding: 24px 0; }
summary::-webkit-details-marker { display: none; }
summary svg { flex: none; width: 21px; transition: transform .25s; }
.architecture summary { padding-inline: 12px; }
.architecture summary span, .questions a, .outro a, .terminal button, .apps small { display: inline-flex; align-items: center; gap: 7px; font-size: 14px; }
.architecture summary span, .questions a { color: var(--vp-c-brand-1); }
.architecture[open] summary svg { transform: rotate(180deg); }
.apps { display: grid; grid-template-columns: repeat(6,1fr); gap: 14px; margin: 48px 0; }
.apps a { display: grid; justify-items: center; gap: 7px; padding-block: 10px; border-radius: 16px; }
.apps span {
  display: grid;
  place-items: center;
  background: linear-gradient(145deg, color-mix(in srgb,var(--color),white 30%),var(--color) 75%);
  box-shadow: inset 0 1px 3px #ffffff96, inset 0 -3px 6px #0001, 0 8px 22px -8px color-mix(in srgb, var(--color) 55%, transparent);
  border-radius: 25%;
  width: 68px;
  aspect-ratio: 1;
  margin-bottom: 9px;
  transition: transform .32s cubic-bezier(.2,.85,.2,1.4);
}
.apps span svg { color: white; stroke-width: 1.8; width: 53%; height: 53%; }
.apps strong { font-size: 15px; }
.apps small { color: var(--bp-text-muted); font-size: 13px; gap: 3px; }
.apps small svg { width: 13px; height: 13px; }
.apps a:hover span { transform: translateY(-6px) rotate(-5deg); }
.apps a:hover small, .questions a:hover { color: var(--vp-c-brand-1); }
.questions, .outro .chapter { display: grid; grid-template-columns: 2fr 3fr; gap: 48px; }
.questions { padding-bottom: clamp(70px, 9vw, 140px); }
.questions .heading { align-items: start; }
.questions details { border-top: 1px solid var(--bp-border); }
.questions details:last-child { border-bottom: 1px solid var(--bp-border); }
.questions details[open] svg { transform: rotate(45deg); }
.questions a { margin: 14px 0 24px; font-weight: 600; }
.questions a svg, .outro svg { width: 17px; height: 17px; }
.questions details[open] a svg { transform: none; }
.outro { position: relative; isolation: isolate; overflow: hidden; margin: 0 clamp(12px, 1.55vw, 30px); border-radius: 30px; color: white; background: #0b1e43; }
.outro img { position: absolute; width: 100%; height: 100%; object-position: 50% 72%; object-fit: cover; z-index: -2; }
.outro::after { content: ""; position: absolute; inset: 0; z-index: -1; background: linear-gradient(90deg,#071836dc,#12224949); }
.outro .chapter { padding-block: clamp(80px, 8vw, 130px); align-items: center; grid-template-columns: 1fr 1.1fr; }
.outro h2 { font-size: clamp(30px,3vw,44px); }
.outro p { margin: 16px 0 24px; color: #ecf6ff; }
.outro a { background: white; color: #102749; padding: 13px 22px; font-weight: 650; border-radius: 32px; }
.terminal { background: #07162cbc; backdrop-filter: blur(22px); border: 1px solid #ffffff38; border-radius: 20px; min-width: 0; font-size: 13px; }
.terminal > div { align-items: center; padding: 8px 18px; border-bottom: 1px solid #ffffff25; }
.terminal button { color: white; min-height: 38px; cursor: pointer; }
.terminal pre { padding: 22px 18px 8px; font-size: 13px; line-height: 1.9; white-space: pre-wrap; overflow-wrap: anywhere; color: #d7f7ff; }
.terminal p { margin: 10px 18px 20px; color: #bfd1df; font-size: 13px; }
@media(max-width: 850px) {
  .apps { grid-template-columns: repeat(3,1fr); }
  .outro .chapter, .questions { grid-template-columns: 1fr; gap: 32px; }
  .questions .heading { margin: 0; }
  .wide { display: none; }
}
@media(max-width: 740px) {
  .chapter { padding-inline: 20px; }
  .heading { flex-direction: column; align-items: start; gap: 12px; margin-bottom: 28px; }
  .heading br { display: none; }
  .heading p { font-size: 14px; }
  .heading > div > span { font-size: 14px; margin-bottom: 8px; }
  h2 { font-size: clamp(27px,7vw,36px); }
  .console-frame { padding: 0; background: transparent; }
  .architecture summary { padding-inline: 0; align-items: start; flex-direction: column; gap: 4px; }
  .apps { margin: 24px 0; gap: 12px 4px; }
  .apps span { width: 50px; }
  .apps strong { font-size: clamp(11px,2.95vw,14px); letter-spacing: -.03em; }
  .apps small { font-size: 12px; }
  summary { font-size: 16px; }
  .outro .chapter { padding-block: 50px; }
  .terminal pre { font-size: 12px; }
}
@media(max-width: 365px) { .apps { grid-template-columns: repeat(2,1fr); } }
</style>
