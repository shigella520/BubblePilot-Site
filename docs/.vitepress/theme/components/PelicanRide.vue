<script setup lang="ts">
import { onMounted, onUnmounted, ref, useTemplateRef, watch } from "vue";

const props = defineProps<{ scene: string }>();
const riding = ref(false);
const crossing = useTemplateRef("crossing");
const rider = useTemplateRef("rider");
const spokes = useTemplateRef("spokes");
const crank = useTemplateRef("crank");
const nearLeg = useTemplateRef("nearLeg");
const farLeg = useTemplateRef("farLeg");
const nearFoot = useTemplateRef("nearFoot");
const farFoot = useTemplateRef("farFoot");

// Solve two equal-length leg segments from the hip to the moving pedal.
// The knee stays on the forward side of the hip-to-ankle line.
function pedal(leg: SVGPathElement, foot: SVGGElement, angle: number) {
  const x = 91 + 15 * Math.cos(angle);
  const y = 137 + 15 * Math.sin(angle);
  const dx = x - 73, dy = y - 94;
  const bend = Math.sqrt(35 ** 2 / (dx * dx + dy * dy) - 0.25);
  const kneeX = 73 + dx / 2 + dy * bend;
  const kneeY = 94 + dy / 2 - dx * bend;
  leg.setAttribute("d", `M73 94 L${kneeX} ${kneeY} L${x} ${y}`);
  foot.setAttribute("transform", `translate(${x} ${y})`);
}

let observer: IntersectionObserver;
let frame = 0;
let timer = 0;
let progress = 0;
let wheel = 0;
let lastTime = 0;

function ride(now: number) {
  const bike = rider.value!;
  const width = crossing.value!.clientWidth;
  const size = bike.clientWidth;
  if (!size) return;
  const elapsed = lastTime ? Math.min(now - lastTime, 64) : 0;
  lastTime = now;
  // Spend about 6–12 seconds on the lake, then disappear between passes.
  const step = elapsed / Math.min(12000, 5000 + width * 4);
  progress += step;
  if (progress >= 1) {
    progress = 0;
    riding.value = false;
    schedule(12000);
    return;
  }

  // Integrate wheel rotation so a resize never jumps the pedals mid-stroke.
  const route = width + size * 2;
  const radius = size * 35 / 200;
  wheel += step * route / radius;
  const angle = wheel / 1.8;
  bike.style.transform = `translateX(${progress * route - size * 1.5}px)`;
  riding.value = true;
  spokes.value!.setAttribute("transform", `rotate(${wheel * 180 / Math.PI})`);
  crank.value!.setAttribute("transform", `rotate(${angle * 180 / Math.PI} 91 142)`);
  pedal(nearLeg.value!, nearFoot.value!, angle);
  pedal(farLeg.value!, farFoot.value!, angle + Math.PI);
  frame = requestAnimationFrame(ride);
}

function schedule(delay: number) {
  clearTimeout(timer);
  lastTime = 0;
  timer = window.setTimeout(() => {
    timer = 0;
    frame = requestAnimationFrame(ride);
  }, delay);
}

function stop() {
  cancelAnimationFrame(frame);
  clearTimeout(timer);
  timer = 0;
  riding.value = false;
}

// A new scene brings the rider back sooner without interrupting a crossing.
watch(() => props.scene, () => { if (timer) schedule(500); });
onMounted(() => {
  observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) schedule(500);
    else stop();
  });
  observer.observe(crossing.value!);
});
onUnmounted(() => {
  observer.disconnect();
  stop();
});
</script>

<template>
  <div ref="crossing" class="crossing" aria-hidden="true">
    <svg ref="rider" class="rider" :class="[scene, { riding }]" viewBox="0 0 200 186" fill="none"
      stroke-linejoin="round" stroke-linecap="round" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bp-plumage" x2=".3" y2="1">
          <stop offset=".44" stop-color="#fffef5" />
          <stop offset="1" stop-color="#b9ddf2" />
        </linearGradient>
        <linearGradient id="bp-pouch" x2=".2" y2="1">
          <stop stop-color="#ffbd54" />
          <stop offset="1" stop-color="#ff6940" />
        </linearGradient>
        <radialGradient id="bp-glow">
          <stop stop-color="#fffdd4" />
          <stop offset=".26" stop-color="#ffcd5f" stop-opacity=".6" />
          <stop offset="1" stop-color="#ffa521" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="bp-beam">
          <stop stop-color="#fff4a8" stop-opacity=".8" />
          <stop offset="1" stop-color="#ffe59a" stop-opacity="0" />
        </linearGradient>
        <g id="bp-wheel">
          <g ref="spokes">
            <path v-for="i in 6" :key="i" d="M0 -30V30" :transform="`rotate(${i * 30})`"
              stroke="#eefaff" stroke-opacity=".75" stroke-width="1.6" />
            <path d="M0 -20V-26 M0 20V26" stroke="#ffb53b" stroke-width="4" />
          </g>
          <circle r="32" stroke="#132b42" stroke-width="6" />
          <circle r="29" stroke="#e6f4fc" stroke-width="2.5" />
          <circle r="4" fill="#102c46" />
        </g>
        <g id="bp-foot">
          <path d="M-6 6H11" stroke="#152b40" stroke-width="5" />
          <path d="M-3 -3Q3 -2 12 0L16 4H-4Z" fill="#ffad2e" stroke="#b95120" stroke-width="1.6" />
        </g>
      </defs>

      <!-- The far pedal passes behind the frame. -->
      <ellipse cx="93" cy="175" rx="91" ry="5" fill="#071d33" opacity=".3" />
      <use href="#bp-wheel" x="43" y="139" />
      <use href="#bp-wheel" x="148" y="139" />
      <path ref="farLeg" stroke="#bd501a" stroke-width="8" />
      <g ref="farFoot"><use href="#bp-foot" /></g>

      <path d="M43 139L91 142" stroke="#163149" stroke-width="9" />
      <path d="M72 95L91 142 M148 139L123 81Q121 77 129 77H137" stroke="#20394b" stroke-width="6" />
      <path d="M43 139L77 107L91 142L133 101L77 107 M130 96L148 139" stroke="#0b4658" stroke-width="9" />
      <path d="M43 139L77 107L91 142L133 101L77 107 M130 96L148 139" stroke="#20d6ca" stroke-width="5" />
      <path d="M62 99H85 M126 77H138" stroke="#152438" stroke-width="9" />
      <path d="M28 103Q48 94 66 108" stroke="#143047" stroke-width="5" />
      <path d="M27 102L32 100" stroke="#ff5750" stroke-width="6" />
      <circle cx="91" cy="142" r="10" fill="#24455b" stroke="#e2f8ff" stroke-width="3" />
      <path ref="crank" d="M76 142H106" stroke="#142b40" stroke-width="5" />
      <path ref="nearLeg" stroke="#ffa526" stroke-width="9" />
      <g ref="nearFoot"><use href="#bp-foot" /></g>

      <!-- A white pelican with a windblown scarf and a long flexible bill. -->
      <g class="bird">
        <path d="M52 69Q25 69 9 56Q10 67 22 76L15 75Q26 92 54 90Z" fill="#224159" />
        <path d="M34 71Q49 59 68 61Q77 59 75 36L100 40Q94 53 101 68C115 99 63 112 34 82L23 66Z"
          fill="url(#bp-plumage)" stroke="#29435a" stroke-width="2.5" />
        <g class="head">
          <path d="M74 47Q75 40 70 33L63 35Q64 26 72 21L62 20Q66 14 77 14L70 8Q83 5 91 9C111 6 123 27 108 43L99 52"
            fill="url(#bp-plumage)" stroke="#29435a" stroke-width="2.5" />
          <path d="M99 32C108 32 145 36 181 44Q166 61 139 63Q106 67 99 32Z"
            fill="url(#bp-pouch)" stroke="#ae4721" stroke-width="2.3" />
          <path d="M102 28Q127 24 179 38Q191 41 184 51L179 45Q130 41 99 35Z"
            fill="#ffbf32" stroke="#ad4f18" stroke-width="2.4" />
          <path d="M114 30Q139 30 163 36" stroke="#fff9b2" stroke-width="3" />
          <path d="M142 58Q155 57 165 51" stroke="#ffd583" stroke-width="2.6" />
          <ellipse cx="87" cy="37" rx="6" ry="3" fill="#ffafa0" />
          <g class="eye">
            <circle cx="96" cy="24" r="5.7" fill="#0b2038" />
            <circle cx="98" cy="22" r="1.8" fill="white" />
          </g>
        </g>
        <g class="scarf">
          <path d="M79 47C50 59 46 23 9 37L19 41L8 49C35 34 51 72 81 55Z" fill="#ed3446" stroke="#a93340" stroke-width="2" />
          <path d="M32 35L28 45 M40 37L36 48" stroke="#fff1cc" stroke-width="4" />
        </g>
        <path d="M73 46Q83 51 100 47L103 56Q89 63 70 55Z" fill="#ff4848" stroke="#b52f3d" stroke-width="2.5" />
        <path d="M65 71Q77 57 98 68Q112 76 129 73Q134 81 120 83L124 86Q109 94 79 86Q68 83 65 77"
          fill="url(#bp-plumage)" stroke="#32526a" stroke-width="2.5" />
        <path d="M84 77Q94 82 107 81" stroke="#99bfd6" stroke-width="3" />
      </g>

      <path d="M136 93Q135 83 146 84L148 95Z" fill="#193046" />
      <path d="M148 85V94" stroke="#ffdc82" stroke-width="5" />
      <g class="light">
        <path d="M148 86L262 100V171L148 94Z" fill="url(#bp-beam)" />
        <circle cx="148" cy="90" r="34" fill="url(#bp-glow)" />
        <circle cx="148" cy="90" r="6" fill="#fffbd1" />
      </g>

      <!-- Broken reflections and spray at the two contact patches. -->
      <g stroke="#d6f8ff" stroke-width="2.5">
        <path d="M-54 177H14 M-17 182H56 M83 179H159 M170 176H179" opacity=".7" />
        <path d="M-13 171H4L-4 166L31 172H59 M96 172H110L103 166L133 172H166" fill="#b3edff" />
        <g class="spray" fill="white">
          <path d="M-26 160L-20 163 M-9 155L-6 159 M82 163L89 165" />
          <circle cx="10" cy="161" r="2" />
          <circle cx="97" cy="158" r="1.7" />
          <circle cx="-40" cy="169" r="1.5" />
        </g>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.crossing { position: relative; flex: 1; min-height: 0; width: 100%; pointer-events: none; }
.rider {
  position: absolute;
  left: 0;
  bottom: 6%;
  height: min(90%, 132px);
  width: auto;
  overflow: visible;
}
.rider:not(.riding) > g { display: none; }
.rider:not(.riding) { visibility: hidden; }
.light { opacity: 0; transition: opacity .65s; }
.evening .light { opacity: .58; }
.night .light { opacity: 1; }
.bird { transform-origin: 75px 98px; animation: rock .6s ease-in-out infinite alternate; }
.head { transform-origin: 86px 48px; animation: nod 1.8s ease-in-out infinite alternate; }
.eye { transform-origin: 96px 24px; animation: blink 3.4s infinite; }
.scarf { transform-origin: 77px 51px; animation: flutter .32s ease-in-out infinite alternate; }
.spray { animation: splash .54s linear infinite; }
@keyframes rock { to { transform: rotate(3deg); } }
@keyframes nod { to { transform: rotate(-7deg); } }
@keyframes blink { 0%, 93%, 100% { transform: scaleY(1); } 96% { transform: scaleY(.1); } }
@keyframes flutter { to { transform: rotate(9deg); } }
@keyframes splash {
  0% { transform: translate(14px, 10px); opacity: 0; }
  40% { transform: translate(0, 0); opacity: 1; }
  100% { transform: translate(-24px, 11px); opacity: 0; }
}
@media (max-width: 760px) {
  .rider { height: min(90%, 102px); bottom: 9%; }
}
@media (prefers-reduced-motion: reduce) {
  .crossing { display: none; }
}
</style>
