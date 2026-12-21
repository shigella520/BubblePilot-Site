<script setup lang="ts">
import { withBase } from "vitepress";
import { ChevronLeft, ChevronRight, Mic, Plus, Video } from "lucide-vue-next";
import type { Scenario } from "../data/scenarios";
import { useLocale } from "../composables/useLocale";

const { t, groupName } = useLocale();
const names = { 我: "Me", 小泡: "Pip", 妈妈: "Mom", 阿哲: "Sam", 林晓: "Alex" };
const initials: Record<string, string> = { 妈: "M", 爸: "D", 哲: "S", 晓: "A" };

defineProps<{ scene: Scenario }>();
const members = {
  幸福小窝: ["妈", "爸", "泡"],
  周末徒步群: ["晓", "哲", "泡"],
};
const waveform = [5, 9, 15, 8, 14, 18, 11, 6, 12, 17, 9, 6, 10, 14, 18, 12, 8, 15, 10, 6, 4, 7, 10, 6, 4];
</script>

<template>
  <div class="device" role="group" :aria-label="`iMessage · ${groupName(scene.group)}`">
    <div :key="scene.id" class="ripple" aria-hidden="true" />
    <div class="frame">
      <div class="screen">
        <div class="status" aria-hidden="true">
          <strong>9:41</strong>
          <span class="island" />
          <svg viewBox="0 0 68 14" fill="currentColor">
            <rect x="0" y="8" width="3" height="5" rx="1" />
            <rect x="4.5" y="6" width="3" height="7" rx="1" />
            <rect x="9" y="3" width="3" height="10" rx="1" />
            <rect x="13.5" y="1" width="3" height="12" rx="1" />
            <path d="M21 4Q29 -2.5 37 4L35 6Q29 1 23 6ZM24 7Q29 3 34 7L32 9Q29 6.6 26 9ZM27 10Q29 8.2 31 10L29 13Z" />
            <rect x="42" y="1.5" width="22" height="11" rx="3" stroke="currentColor" opacity=".5" fill="none" />
            <rect x="43.5" y="3" width="18" height="8" rx="1.6" />
            <path d="M65.5 5q3 2 0 4Z" opacity=".5" />
          </svg>
        </div>
        <div class="group">
          <div class="back" aria-hidden="true"><ChevronLeft /><span>3</span></div>
          <div>
            <div class="faces" aria-hidden="true">
              <span v-for="name in members[scene.group]" :key="name" class="avatar" :data-member="name">
                <img v-if="name === '泡'" :src="withBase('/bubblepilot-icon.png')" alt="" />
                <template v-else>{{ t(name, initials[name] ?? name) }}</template>
              </span>
            </div>
            <div class="group-name">{{ groupName(scene.group) }}<ChevronRight /></div>
          </div>
          <Video class="camera" aria-hidden="true" />
        </div>

        <div :key="scene.id" class="thread">
          <template v-for="(msg, i) in scene.bubbles" :key="i">
            <div v-if="msg.time" class="timestamp">{{ msg.time }}</div>
            <div v-if="msg.from === '我'" class="outgoing bp-bubble-enter" :style="{ animationDelay: i * 40 + 'ms' }">
              <div class="bubble">{{ msg.text }}</div>
              <div class="receipt">{{ t("已送达", "Delivered") }}</div>
            </div>
            <div v-else class="incoming bp-bubble-enter" :style="{ animationDelay: i * 40 + 'ms' }">
              <span class="avatar" :data-member="msg.from.slice(-1)" aria-hidden="true">
                <img v-if="msg.from === '小泡'" :src="withBase('/bubblepilot-icon.png')" alt="" />
                <template v-else>{{ t(msg.from.slice(-1), names[msg.from].charAt(0)) }}</template>
              </span>
              <div class="message">
                <div class="sender">{{ t(msg.from, names[msg.from]) }}</div>
                <div v-if="msg.attachment === 'voice'" class="bubble audio">
                  <div class="player">
                    <span class="play" />
                    <div class="wave" aria-hidden="true">
                      <span v-for="(height, n) in waveform" :key="n" :style="{ height: height / 18 * 100 + '%' }" />
                    </div>
                    <span>{{ msg.duration }}</span>
                  </div>
                  {{ msg.text }}
                </div>
                <div v-else-if="msg.attachment === 'route'" class="route">
                  <svg viewBox="0 0 210 72" aria-hidden="true">
                    <defs>
                      <linearGradient id="elevation" x2="0" y2="1">
                        <stop stop-color="#10b981" stop-opacity=".55" />
                        <stop offset="1" stop-color="#10b981" stop-opacity=".04" />
                      </linearGradient>
                    </defs>
                    <path d="M0 18H210M0 36H210M0 54H210" stroke="currentColor" opacity=".13" stroke-dasharray="3 3"/>
                    <path d="M0 66L22 52L29 54L52 34L74 47L86 44L96 49L117 16L122 22L133 8L164 39L182 33L210 64V72H0Z" fill="url(#elevation)" />
                    <path d="M0 66L22 52L29 54L52 34L74 47L86 44L96 49L117 16L122 22L133 8L164 39L182 33L210 64" fill="none" stroke="#10b981" stroke-width="2.5" />
                    <circle cx="133" cy="8" r="3.5" fill="#10b981" stroke="white" stroke-width="1.5" />
                    <text x="204" y="13" fill="currentColor" text-anchor="end" font-size="11">14.2 km</text>
                  </svg>
                  {{ msg.text }}
                </div>
                <template v-else>
                  <div class="bubble">{{ msg.text }}</div>
                  <div v-if="msg.attachment === 'radio'" class="radio">
                    <div class="player">
                      <img :src="withBase('/evening-narrow.webp')" alt="" />
                      <span class="play" />{{ t("北山电台", "Trail Radio") }} <small>03:18</small>
                    </div>
                    <strong>{{ t("周末徒步群日报 · 12 月 20 日", "Trail Club · Dec 20") }}</strong>
                    <small>parrotbox.local</small>
                  </div>
                </template>
              </div>
            </div>
          </template>
        </div>
        <div class="composer" aria-hidden="true">
          <Plus />
          <span>{{ t("iMessage 信息", "iMessage") }}<Mic /></span>
        </div>
        <div class="home-bar" />
      </div>
    </div>
  </div>
</template>

<style scoped>
/* One coordinate system for the frame, message text and status icons. */
.device {
  container-type: inline-size;
  width: min(100%, var(--phone-width, 318px));
  justify-self: center;
  position: relative;
}
.ripple {
  position: absolute;
  inset: 50% auto auto 50%;
  width: 145%;
  aspect-ratio: 1;
  transform: translate(-50%,-50%);
  border-radius: 50%;
  z-index: -1;
  pointer-events: none;
  background: radial-gradient(circle at 60% 35%, color-mix(in srgb, var(--accent) 23%, transparent), var(--tint));
  box-shadow: 0 0 0 8cqw color-mix(in srgb, var(--accent) 5%, transparent), 0 0 0 18cqw color-mix(in srgb, var(--accent) 3%, transparent);
  animation: ripple-in .65s ease-out;
}
@keyframes ripple-in { from { opacity: .2; scale: .9; } }
.frame {
  font-size: 4.52cqw;
  position: relative;
  aspect-ratio: 1 / 2.09;
  border-radius: 15.5% / 7.42%;
  background: #111114;
  box-shadow: inset 0 0 0 .28cqw #82848b, inset 0 0 0 .78cqw #dbdbe1,
    inset 0 0 0 1cqw #62646a, 0 2cqw 4cqw -2cqw #10162b36, 0 10cqw 18cqw -6cqw #10162b38;
}
.frame::before, .frame::after {
  content: "";
  position: absolute;
  height: 10%;
  width: .8%;
  right: 100%;
  top: 27%;
  border-radius: 1cqw 0 0 1cqw;
  background: #9a9aa3;
  box-shadow: 0 24cqw #9a9aa3;
}
.frame::after { left: 100%; top: 32%; height: 14%; transform: scaleX(-1); box-shadow: none; }
.screen {
  position: absolute;
  inset: 2.95cqw;
  border-radius: 12.55cqw;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  -webkit-text-size-adjust: 100%;
  line-height: 1.4;
  color: var(--imsg-in-text);
  background: var(--imsg-canvas);
  --blue: #087fff;
}
.status, .group {
  background: var(--imsg-chrome);
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  flex: none;
}
.status { height: 11.5cqw; padding: 1cqw 6.2cqw 0; font-size: 3.7cqw; }
.status strong { padding-left: 2.6cqw; font-weight: 650; }
.status svg { width: 18.7cqw; justify-self: end; }
.island { background: #000; border-radius: 9cqw; width: 29cqw; height: 8cqw; box-shadow: 0 0 0 .25cqw #8882; }
.island::after {
  content: "";
  float: right;
  margin: 2.8cqw;
  width: 2.4cqw;
  height: 2.4cqw;
  background: radial-gradient(circle at 65% 30%, #284571, #101225 60%);
  border-radius: 50%;
}
.group { border-bottom: 1px solid var(--imsg-border); padding: 1.6cqw 4cqw 2cqw; }
.back, .group-name, .faces, .player, .wave, .composer, .composer span { display: flex; align-items: center; }
.back, .camera { color: var(--blue); }
.camera { justify-self: end; width: 6.6cqw; height: 6.6cqw; }
.back svg { width: 7cqw; height: 7cqw; stroke-width: 2.8; }
.back span, .play { background: var(--blue); color: white; border-radius: 50%; display: grid; place-items: center; }
.back span { width: 5.5cqw; height: 5.5cqw; font-size: .8em; font-weight: 600; }
.faces { justify-content: center; gap: 1cqw; }
.avatar {
  width: 8.4cqw;
  height: 8.4cqw;
  flex: none;
  display: grid;
  place-items: center;
  border-radius: 50%;
  overflow: hidden;
  font-size: 3.55cqw;
  line-height: 1;
  font-weight: 600;
  color: white;
  background: linear-gradient(#f6ad54, #e9761c);
}
.avatar[data-member="妈"] { background: linear-gradient(#ff829d, #e53869); }
.avatar[data-member="晓"] { background: linear-gradient(#37cdb1, #00826e); }
.avatar[data-member="哲"] { background: linear-gradient(#6dbfff, #4364da); }
.avatar[data-member="泡"] { background: #e4f1ff; box-shadow: inset 0 0 0 .25cqw #2175db30; }
.avatar img { width: 100%; height: 100%; transform: scale(1.13); }
.group-name { justify-content: center; gap: .4cqw; margin-top: 1cqw; font-size: .85em; font-weight: 600; }
.group-name svg { width: 1em; height: 1em; opacity: .45; }
.thread { flex: 1; padding: 3.4cqw; display: flex; flex-direction: column; gap: 3.15cqw; }
.timestamp, .receipt, .sender, .radio small { font-size: .8em; color: var(--imsg-muted); font-weight: 500; }
.timestamp { text-align: center; }
.receipt { text-align: right; margin: .65cqw 1cqw 0; }
.sender { margin: 0 0 .8cqw 3cqw; }
.incoming { display: flex; align-items: flex-end; gap: 3cqw; }
.message, .outgoing { max-width: 82%; }
.outgoing { align-self: flex-end; }
.bubble {
  padding: 2.35cqw 3.75cqw;
  border-radius: 5.35cqw;
  background: var(--imsg-in-bg);
  position: relative;
  white-space: pre-line;
}
.outgoing .bubble { color: white; background: var(--blue); }
/* A transparent SVG mask leaves the adjacent avatar fully visible. */
.bubble::after {
  content: "";
  position: absolute;
  bottom: 0;
  left: -1.6cqw;
  width: 5.6cqw;
  height: 5.6cqw;
  background: inherit;
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M6 0C6 9 6 15 0 19Q10 19 17 13L17 0Z'/%3E%3C/svg%3E") center / contain no-repeat;
}
.outgoing .bubble::after { left: auto; right: -1.6cqw; transform: scaleX(-1); }
.audio { font-size: .95em; }
.player { gap: 2.5cqw; margin-bottom: 2cqw; font-variant-numeric: tabular-nums; }
.wave { flex: 1; justify-content: space-between; height: 6cqw; }
.wave span { width: .88cqw; background: currentColor; border-radius: 1cqw; opacity: .75; }
.play { width: 8cqw; height: 8cqw; }
.play::after { content: ""; margin-left: .65cqw; border-left: 3.1cqw solid currentColor; border-block: 2cqw solid transparent; }
.radio, .route { border-radius: 4cqw; background: var(--imsg-in-bg); overflow: hidden; padding-bottom: 2.5cqw; font-size: .93em; }
.route { text-align: center; width: 69cqw; }
.route svg { width: 100%; padding: 2cqw; }
.radio { margin-top: 2cqw; }
.radio .player { isolation: isolate; position: relative; color: white; padding: 13cqw 3cqw 3cqw; background: #452362; }
.radio .player img, .radio .player::before { position: absolute; z-index: -2; inset: 0; height: 100%; width: 100%; object-fit: cover; object-position: center 75%; }
.radio .player::before { content: ""; z-index: -1; background: linear-gradient(transparent,#100d27c9); }

.radio .play { background: #fff3; }
.radio .player small { margin-left: auto; color: white; }
.radio > :is(strong, small) { display: block; margin-left: 3cqw; }
.composer { flex: none; gap: 2cqw; padding: 2cqw 3.5cqw; color: var(--imsg-muted); font-size: .92em; }
.composer > svg { background: var(--imsg-in-bg); border-radius: 50%; padding: 1.8cqw; width: 9cqw; height: 9cqw; }
.composer span { border: 1px solid var(--imsg-border); flex: 1; border-radius: 9cqw; padding: 2.3cqw 3.5cqw; justify-content: space-between; }
.composer span svg { width: 5cqw; height: 5cqw; }
.home-bar { flex: none; margin: 2cqw auto 2.5cqw; background: currentColor; width: 34cqw; height: 1.2cqw; border-radius: 2cqw; }
</style>
