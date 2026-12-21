<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import { useLocale } from "../composables/useLocale";
import { englishScenarios } from "../data/scenarios.en";
import {
  ArrowUpRight, BellRing, Brain, ChevronLeft, ChevronRight,
  Film, Home, Radio, ShieldCheck,
} from "lucide-vue-next";
import { scenarios as chineseScenarios } from "../data/scenarios";
import MessagePhone from "./MessagePhone.vue";

const { en, t, localPath, groupName } = useLocale();
const scenarios = computed(() => en.value ? englishScenarios : chineseScenarios);
const icons = { media: Film, home: Home, schedule: BellRing, radio: Radio, memory: Brain };
const track = ref<HTMLElement>();
const stage = ref<HTMLElement>();
const index = ref(0);
const current = computed(() => scenarios.value[index.value]!);
const count = scenarios.value.length;
let frame = 0;

// CSS defines both the breakpoint and the sticky travel distance.
function geometry() {
  if (!track.value || !stage.value) return;
  const top = parseFloat(getComputedStyle(stage.value).top);
  const travel = track.value.offsetHeight - stage.value.offsetHeight;
  if (!travel || !Number.isFinite(top)) return;
  return { offset: top - track.value.getBoundingClientRect().top, travel };
}

function syncScroll() {
  frame = 0;
  const g = geometry();
  if (!g) return;
  index.value = Math.max(0, Math.min(count - 1, Math.round((g.offset / g.travel) * (count - 1))));
}

function requestSync() {
  if (!frame) frame = requestAnimationFrame(syncScroll);
}

function select(target: number) {
  index.value = (target + count) % count;
  const g = geometry();
  if (!g) return;
  // Move directly to the selected stop, without playing intervening scenes.
  window.scrollTo({
    top: window.scrollY - g.offset + g.travel * index.value / (count - 1),
    behavior: "instant",
  });
}

let start: Touch | undefined;
function swipe(event: TouchEvent) {
  const end = event.changedTouches[0];
  if (!start || !end) return;
  const dx = start.clientX - end.clientX;
  const dy = start.clientY - end.clientY;
  start = undefined;
  if (Math.abs(dx) > Math.max(40, Math.abs(dy) * 1.5)) select(index.value + Math.sign(dx));
}

onMounted(() => {
  syncScroll();
  window.addEventListener("scroll", requestSync, { passive: true });
  window.addEventListener("resize", requestSync);
});
onBeforeUnmount(() => {
  window.removeEventListener("scroll", requestSync);
  window.removeEventListener("resize", requestSync);
  cancelAnimationFrame(frame);
});
</script>

<template>
  <div ref="track" class="scene-track" :style="{ '--steps': count - 1 }">
    <div
      ref="stage"
      class="scene-stage"
      role="region"
      :aria-label="t('iMessage 场景演示', 'Sample iMessage chats')"
      :style="{ '--accent': current.color }"
      @keydown.left.prevent="select(index - 1)"
      @keydown.right.prevent="select(index + 1)"
      @touchstart.passive="start = $event.touches.length === 1 ? $event.touches[0] : undefined"
      @touchend.passive="swipe"
      @touchcancel="start = undefined"
    >
      <div class="tabs" role="group" :aria-label="t('选择使用场景', 'Choose a scenario')">
        <button
          v-for="(item, i) in scenarios"
          :key="item.id"
          type="button"
          :aria-label="item.label"
          :aria-pressed="i === index"
          @click="select(i)"
        >
          <component :is="icons[item.id]" aria-hidden="true" />
          {{ item.tab }}
        </button>
      </div>

      <MessagePhone :scene="current" />

      <div class="deck">
        <article
          v-for="(item, i) in scenarios"
          :key="item.id"
          :aria-hidden="i !== index"
          :style="{ '--depth': (i - index + count) % count }"
          :class="{ front: i === index }"
        >
          <div class="content">
            <div class="meta">
              <span><component :is="icons[item.id]" aria-hidden="true" /></span>
              {{ item.label }}
              <small>{{ groupName(item.group) }}</small>
            </div>
            <h3>{{ item.headline }}</h3>
            <p>{{ item.summary }}</p>
            <ol>
              <li v-for="([name, text], step) in item.steps" :key="name">
                <span>{{ step + 1 }}</span>
                <div><strong>{{ name }}</strong>{{ text }}</div>
              </li>
            </ol>
            <div class="guard"><ShieldCheck aria-hidden="true" />{{ item.permission }}</div>
          </div>
        </article>
      </div>

      <div class="controls">
        <button type="button" :aria-label="t('上一个场景', 'Previous example')" @click="select(index - 1)"><ChevronLeft /></button>
        <span aria-live="polite" aria-atomic="true">
          <span class="sr-only">{{ current.label }} </span>
          <b>0{{ index + 1 }}</b> / 0{{ count }}
        </span>
        <button type="button" :aria-label="t('下一个场景', 'Next example')" @click="select(index + 1)"><ChevronRight /></button>
        <div class="positions" aria-hidden="true">
          <span v-for="(_, n) in scenarios" :key="n" :class="{ on: n === index }" />
        </div>
        <a :href="localPath(current.guide)">{{ t("查看配置", "Setup guide") }}<ArrowUpRight /></a>
      </div>
    </div>
  </div>
</template>

<style scoped>
.scene-stage {
  --ink: var(--accent);
  --tint: color-mix(in srgb, var(--accent) 10%, transparent);
  position: relative;
  display: grid;
  gap: 24px;
  margin: auto;
  max-width: 570px;
  touch-action: pan-y pinch-zoom;
  align-items: center;
  isolation: isolate;
}
:is(.dark) .scene-stage { --ink: color-mix(in srgb, var(--accent), white 48%); }
.scene-stage::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background: radial-gradient(ellipse closest-side at 50% 34%, var(--tint), transparent);
}
.tabs {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 2px;
  padding: 4px;
  background: color-mix(in srgb, var(--bp-text) 5%, transparent);
  border-radius: 18px;
}
button, .controls a {
  cursor: pointer;
  display: inline-flex;
  justify-content: center;
  align-items: center;
  color: var(--bp-text-muted);
  font-size: 14px;
  font-weight: 600;
  gap: 6px;
  transition: color .2s, background .2s;
}
button:hover, .controls a:hover { color: var(--ink); }
button:focus-visible, a:focus-visible { outline: 2px solid var(--ink); outline-offset: 2px; }
.tabs button { min-height: 42px; border-radius: 14px; }
.tabs button[aria-pressed="true"], .controls button {
  background: var(--bp-bg-card-strong);
  box-shadow: 0 1px 5px #0001, 0 2px 3px #00000008;
}
.tabs button[aria-pressed="true"], .controls a, .meta { color: var(--ink); }
svg { width: 18px; height: 18px; flex-shrink: 0; }
.deck { display: grid; margin-bottom: 24px; }
article {
  grid-area: 1 / 1;
  border-radius: 28px;
  background: linear-gradient(145deg, var(--tint), transparent 45%), linear-gradient(var(--bp-bg-card-strong) 0 100%), var(--bp-bg);
  border: 1px solid var(--bp-border);
  box-shadow: 0 16px 34px -20px #13274e33;
  transform-origin: center bottom;
  z-index: calc(var(--steps) + 1 - var(--depth));
  --level: min(2, var(--depth));
  transform: translateY(calc(var(--level) * 12px)) scale(calc(1 - var(--level) * .059));
  opacity: clamp(0, 3 - var(--depth), 1);
  transition: transform .5s cubic-bezier(.2,.8,.25,1), opacity .25s;
}
article.front { transition-property: transform; }
article:not(.front) { pointer-events: none; }
.content {
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: clamp(22px, 3vw, 38px);
  opacity: 0;
  font-size: 15px;
  line-height: 1.65;
  color: var(--bp-text-muted);
}
.front .content { opacity: 1; animation: card-in .4s ease-out; }
@keyframes card-in { from { opacity: .2; transform: translateY(10px); } }
.meta, .guard, .controls, li { display: flex; align-items: center; gap: 12px; }
.meta { font-weight: 650; }
.meta span {
  background: var(--tint);
  border-radius: 14px;
  width: 42px;
  height: 42px;
  display: grid;
  place-items: center;
}
.meta svg { width: 22px; height: 22px; }
.meta small { margin-left: auto; color: var(--bp-text-muted); font-weight: 500; }
h3 {
  margin: 20px 0 10px;
  color: var(--bp-text);
  font-size: clamp(21px, 2.3vw, 31px);
  letter-spacing: -.028em;
  font-weight: 750;
  line-height: 1.3;
  text-wrap: balance;
}
ol { margin: 22px 0; display: grid; gap: 14px; padding: 0; list-style: none; }
li { position: relative; align-items: flex-start; font-size: 14px; }
li strong { display: block; font-size: 15px; color: var(--bp-text); }
li span {
  width: 24px;
  height: 24px;
  flex: none;
  border-radius: 50%;
  color: var(--ink);
  background: var(--tint);
  font-size: 12px;
  font-weight: 700;
  text-align: center;
  line-height: 24px;
}
li:first-child::after { content: ""; position: absolute; top: 28px; bottom: -10px; left: 11px; border-left: 2px dotted var(--bp-border); }
.guard { border-top: 1px solid var(--bp-border); padding-top: 16px; font-size: 13px; margin-top: auto; gap: 8px; }
.guard svg { color: var(--ink); }
.controls { gap: 15px; font-size: 13px; font-variant-numeric: tabular-nums; color: var(--bp-text-muted); }
.positions { display: flex; gap: 5px; flex: 1; padding-inline: 14px; }
.positions span { flex: 1; height: 4px; border-radius: 5px; background: var(--bp-border); transition: background .35s, flex .35s; }
.positions span.on { background: var(--ink); flex: 2; }
.controls b { color: var(--bp-text); }
.controls button { width: 42px; height: 42px; border-radius: 50%; border: 1px solid var(--bp-border); }
.controls button:hover { background: var(--tint); }
.controls a { margin-left: auto; min-height: 42px; }
@media (max-width: 530px) {
  .positions { display: none; }
  .tabs button { flex-direction: column; gap: 3px; font-size: 12px; line-height: 1.3; min-height: 54px; }
  .content { font-size: 14px; }
  .controls { gap: 10px; }
}
@media (min-width: 900px) and (min-height: 510px) {
  .scene-track::after { content: ""; display: block; height: calc(var(--steps) * clamp(320px, 52vh, 580px)); }
  .scene-stage {
    --height: min(820px, 100vh - var(--vp-nav-height));
    --phone-width: min(344px, (var(--height) - 54px) / 2.09);
    position: sticky;
    top: calc((100vh + var(--vp-nav-height) - var(--height)) / 2);
    height: var(--height);
    max-width: 1050px;
    grid-template-columns: minmax(0, 4fr) minmax(0, 5.4fr);
    grid-template-rows: auto auto auto;
    align-content: center;
    column-gap: clamp(32px, 6vw, 88px);
    row-gap: clamp(16px, 3.5vh, 32px);
  }
  .device { grid-column: 1; grid-row: 1 / 4; }
  .scene-stage::before { inset: -12%; background: radial-gradient(ellipse 32% 50% at 26% 50%, var(--tint), transparent); }
}
@media (min-width: 900px) and (max-height: 760px) {
  .scene-stage { row-gap: 16px; }
  .content { padding: 21px 26px; font-size: 14px; }
  h3 { margin: 12px 0 6px; font-size: 24px; }
  ol { margin: 14px 0; gap: 10px; }
  .guard { padding-top: 12px; }
}
@media (min-width: 900px) and (min-height: 510px) and (max-height: 579px) {
  .scene-stage { row-gap: 10px; }
  .content { padding: 15px 22px; }
  .meta span { width: 32px; height: 32px; border-radius: 10px; }
  h3 { font-size: 22px; margin: 10px 0 0; }
  .content p { display: none; }
}
</style>
