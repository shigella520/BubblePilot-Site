<script setup lang="ts">
import { useLocale } from "../composables/useLocale";
import { computed, onMounted, ref, watch } from "vue";
import { useData, withBase } from "vitepress";
import { ArrowRight, ChevronDown, MoonStar, Sun, Sunset, MessageCircle } from "lucide-vue-next";
import PelicanRide from "./PelicanRide.vue";

const { t, localPath } = useLocale();

const moments = computed(() => [
  {
    name: t("清晨", "Morning"), image: "morning", icon: Sun,
    sender: t("阿嫲的语音", "Grandma’s voice note"), voice: true,
    question: t("小泡，今日几点饮茶呀？", "Pip, what time is dim sum?"),
    answer: t("阿嫲，群入面约咗十点。\n阿明九点半嚟接你。", "Grandma, it’s at 10. Alex will pick you up at 9:30."),
  },
  {
    name: t("黄昏", "Dusk"), image: "evening", icon: Sunset,
    sender: t("徒步群 · 阿哲", "Trail Club · Sam"), voice: false,
    question: t("周六拼车，大家改完报名够坐吗？", "Do we have enough seats for Saturday?"),
    answer: t("按群里最后一次接龙，12 人出发。两辆车共 10 个座位，还差 2 个。", "The latest sign-up has 12 hikers. Two cars seat 10. We need 2 more seats."),
  },
  {
    name: t("夜晚", "Night"), image: "night", icon: MoonStar,
    sender: t("家庭群 · 爸爸", "Family · Dad"), voice: false,
    question: t("这周用电怎么涨了这么多？", "Pip, why did power use jump?"),
    answer: t("多用的 36 度电里，热水器占了 29 度。先看看凌晨的定时加热设置。", "Up 36 kWh. The heater used 29 extra, mostly overnight."),
  },
]);
const { isDark } = useData();
const active = ref(0);
const hasSwitched = ref(false);
const moment = computed(() => moments.value[active.value]!);

onMounted(() => {
  // Hydrate the prerendered morning scene before applying the saved theme.
  watch(isDark, (dark) => { active.value = dark ? 2 : 0; }, { immediate: true });
  // Animate only changes after the initial theme sync.
  watch(active, () => { hasSwitched.value = true; }, { once: true });
});
</script>

<template>
  <section class="lake-hero" :class="[moment.image, { initial: !hasSwitched }]" aria-labelledby="hero-title">
    <div class="landscape" aria-hidden="true">
      <picture v-for="(item, i) in moments" :key="item.image" :class="{ current: i === active }">
        <source media="(max-width: 760px)" :srcset="withBase('/' + item.image + '-narrow.webp')" />
        <img :src="withBase('/' + item.image + '.webp')" alt="" :fetchpriority="i === active ? 'high' : 'low'" />
      </picture>
    </div>
    <div class="intro">
      <p class="kicker">BubblePilot <span></span> {{ t("开源自托管", "Open source · Self-hosted") }}</p>
      <h1 id="hero-title">{{ t("识发信息，", "If you can text, ") }}<br class="compact" /><em>{{ t("就识用 AI", "you can use AI.") }}</em></h1>
      <p class="sub">{{ t("一个人折腾，一家人享用。", "You run it. Your family just texts it.") }}<br class="compact" />{{ t("照常发 iMessage，不用装新 App。", " No extra app. Just iMessage.") }}</p>
      <div class="actions">
        <a href="#scenarios"><MessageCircle />{{ t("体验场景", "See it in action") }}</a>
        <a :href="localPath('/guide/quickstart')">{{ t("开始部署", "Set it up") }}<ArrowRight /></a>
      </div>
    </div>
    <div class="lake-scene">
      <div :key="moment.image" class="exchange" aria-live="polite">
        <div class="ask">
          <div class="sender">
            {{ moment.sender }}
            <svg v-if="moment.voice" viewBox="0 0 70 16" aria-hidden="true">
              <path d="M2 7v2m4-5v8m4-10v12m4-9v6m4-4v2m4-5v8m4-6v4m4-7v10m4-12v14m4-11v8m4-5v2m4-3v4m4-7v10m4-8v6m4-4v2m4-5v8m4-6v4" />
            </svg>
          </div>
          {{ moment.question }}
        </div>
        <div class="response">
          <img :src="withBase('/bubblepilot-icon.png')" width="44" height="44" :alt="t('小泡', 'Pip')" />
          <div>{{ moment.answer }}</div>
        </div>
      </div>
      <PelicanRide :scene="moment.image" />
    </div>
    <div class="times" role="group" :aria-label="t('切换一天中的对话', 'Choose a time of day')">
      <span class="lens" :style="{ transform: 'translateX(' + active * 100 + '%)' }" />
      <button v-for="(item, i) in moments" :key="item.name" type="button"
        :aria-pressed="active === i" @click="active = i">
        <component :is="item.icon" />{{ item.name }}
      </button>
    </div>
    <a class="discover" href="#scenarios" :aria-label="t('向下查看使用场景', 'Explore sample chats')"><ChevronDown /></a>
  </section>
</template>

<style scoped>
.lake-hero {
  --hero-ink: #0b213c;
  --hero-blue: #006eea;
  position: relative;
  isolation: isolate;
  overflow: hidden;
  margin: 6px clamp(12px, 1.55vw, 30px) 0;
  height: clamp(640px, min(65vw, 100svh - 92px), 1060px);
  color: var(--hero-ink);
  border-radius: clamp(24px, 2.1vw, 40px);
  text-align: center;
  background: #dcedfa;
  transition: color .45s;
}
.evening { --hero-ink: #2d1b3a; --hero-blue: #974252; }
.night { --hero-ink: #fff; --hero-blue: #97d5ff; background: #142752; }
.landscape, picture, picture img {
  position: absolute;
  inset: 0;
  height: 100%;
  width: 100%;
}
.landscape { z-index: -1; }
picture { opacity: 0; transition: opacity .65s; }
picture.current { opacity: 1; }
.intro { position: absolute; top: 10%; inset-inline: 0; }
.kicker {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-weight: 600;
  letter-spacing: .07em;
  font-size: 14px;
}
.kicker span { width: 4px; height: 4px; background: currentColor; border-radius: 50%; }
h1 {
  margin: clamp(14px, 2.1vh, 26px) 0 0;
  font-size: clamp(48px, min(4.85vw,9vh), 90px);
  line-height: 1.14;
  letter-spacing: -.032em;
  font-weight: 750;
}
em { color: var(--hero-blue); font-style: normal; letter-spacing: -.038em; transition: color .45s; }
.sub { margin-top: 20px; line-height: 1.6; font-size: clamp(16px, 1.27vw, 21px); opacity: .83; }
.compact { display: none; }
.actions { display: flex; gap: 14px; margin-top: clamp(22px, 3.7vh, 40px); justify-content: center; }
.actions a {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  gap: 9px;
  font-weight: 600;
  font-size: 16px;
  color: #fff;
  padding: 0 25px;
  height: 52px;
  background: #0c213c;
  border-radius: 100px;
  transition: transform .25s, box-shadow .25s;
  box-shadow: 0 6px 16px #1527471a;
}
.actions a + a { color: #0c213c; background: #ffffffcf; backdrop-filter: blur(16px); }
.night .actions a:first-child { background: #0574ec; }
.actions a:hover { transform: translateY(-3px); box-shadow: 0 8px 24px #14284530; }
.actions svg { width: 18px; height: 18px; }
.lake-scene {
  position: absolute;
  inset: 54% 0 calc(5% + 50px);
  display: flex;
  flex-direction: column;
  align-items: center;
}
.exchange {
  flex: none;
  width: clamp(414px, 39%, 550px);
  display: grid;
  gap: 16px;
  text-align: left;
  font-weight: 500;
  font-size: clamp(16px, min(1.2vw, 2.2svh), 20px);
  line-height: 1.55;
}
.ask, .response div {
  position: relative;
  padding: .72em 1.18em;
  border-radius: 1.38em;
  box-shadow: 0 8px 28px #142a4626, inset 0 1px 1px #ffffff54;
}
.ask { justify-self: end; color: white; background: linear-gradient(#2696ff,#0075fb); border-bottom-right-radius: .42em; }
.sender { display: flex; align-items: center; gap: 10px; font-size: max(12px, .72em); margin-bottom: .25em; }
.sender svg { width: 5em; height: 1.2em; stroke: currentColor; stroke-width: 2.4; stroke-linecap: round; }
.response { display: flex; align-items: end; gap: 12px; }
.response div {
  max-width: min(82%, 22em);
  white-space: pre-line;
  color: #14243c;
  background: #fffffff2;
  border-bottom-left-radius: .42em;
  backdrop-filter: blur(16px);
}
.ask::after, .response div::after {
  content: "";
  position: absolute;
  bottom: 0;
  right: -.3em;
  width: .7em;
  height: .72em;
  background: #0075fb;
  clip-path: polygon(0 0, 40% 0, 52% 48%, 70% 80%, 100% 100%, 0 91%);
}
.response div::after { left: -.3em; transform: scaleX(-1); background: #fff; }
.response img { width: 2.45em; height: 2.45em; border-radius: 50%; background: white; box-shadow: 0 3px 15px #293c5440; }
.times {
  position: absolute;
  bottom: 5%;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  border-radius: 90px;
  padding: 5px;
  box-shadow: 0 5px 20px #0b193529, inset 0 0 0 1px #ffffff57;
  background: #112c4769;
  backdrop-filter: blur(22px) saturate(1.2);
}
.times button {
  position: relative;
  display: flex;
  width: 92px;
  height: 40px;
  align-items: center;
  justify-content: center;
  gap: 7px;
  cursor: pointer;
  border-radius: 32px;
  font-size: 14px;
  font-weight: 550;
  color: #fff;
  transition: color .3s;
}
.times button[aria-pressed=true] { color: #0d233b; }
.times svg { width: 17px; height: 17px; }
.lens { position: absolute; left: 5px; width: calc((100% - 10px) / 3); inset-block: 5px; border-radius: 44px; background: white; transition: transform .45s cubic-bezier(.16,1,.3,1); }
.lake-hero.initial, .initial :is(picture, em, .lens, button) { transition: none; }
.discover { position: absolute; bottom: 5%; right: 4%; display: grid; place-items: center; width: 42px; height: 42px; border: 1px solid #fff8; border-radius: 50%; color: white; }
@media (prefers-reduced-motion: no-preference) {
  .ask, .response { animation: bp-bubble-pop .45s cubic-bezier(.2,.8,.3,1) both; }
  .response { animation-delay: .19s; }
  @supports (animation-timeline: view()) {
    .lake-hero { view-timeline: --hero; }
    .landscape, .intro { animation: retreat linear both; animation-timeline: --hero; animation-range: exit 0% exit 100%; }
    .intro { --shift: 6vh; }
    @keyframes retreat { to { transform: translateY(var(--shift, 14vh)); } }
  }
}
@media (max-width: 1050px) {
  .exchange { width: max(410px, 42%); }
  .sub { font-size: 15px; }
}
@media (max-width: 760px) {
  .lake-hero { margin: 3px 10px 0; height: clamp(650px, 100svh - 82px, 870px); }
  .compact { display: initial; }
  h1 { font-size: clamp(32px, min(8.7vw, 5.7svh), 54px); line-height: 1.19; }
  .kicker { font-size: 12px; }
  .intro { top: 7%; }
  .sub { font-size: clamp(13px, 3.5vw, 16px); margin-top: 15px; }
  .actions { margin-top: 22px; gap: 10px; }
  .actions a { font-size: 14px; padding: 0 17px; height: 44px; gap: 6px; }
  .actions svg { width: 16px; }
  .lake-scene { inset: 52% 0 calc(3% + 46px); }
  .exchange { width: min(84%, 365px); gap: 11px; font-size: 14px; }
  .response { gap: 8px; }
  .response div { max-width: min(82%, 17em); }
  .times { bottom: 3%; }
  .times button { width: 80px; font-size: 13px; height: 36px; }
  .discover { display: none; }
}

:lang(en) .times button { width: 105px; }
@media (max-width: 760px) {
  :lang(en) .times button { width: 92px; gap: 4px; font-size: 12px; }
  .sub { text-wrap: balance; padding-inline: 8px; }
  :lang(en) .sub { max-width: 385px; margin-inline: auto; font-size: clamp(13px, 3.3vw, 15px); }
  :lang(en) .sub .compact { display: none; }
}
@media (max-width: 359px) {
  .exchange { font-size: 13px; width: 91%; }
  .times button { width: 73px; }
}
@media (min-width: 761px) and (min-aspect-ratio: 19/10) {
  picture img { object-fit: cover; object-position: 50% 68%; }
}
</style>
