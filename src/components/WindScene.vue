<script setup>
import { onMounted, onUnmounted, ref, watchEffect } from 'vue'
import offshore from '../assets/prepared/offshore.webp'
import small from '../assets/prepared/offshore-small.webp'

const props = defineProps({ paused: Boolean })
const turbine = ref()
const frame = ref()
const visible = ref(true)
// SVG coordinates stay anchored at the shaft even with a negative viewBox.
watchEffect(() => {
  const svg = turbine.value
  if (!svg) return
  if (props.paused || !visible.value) svg.pauseAnimations?.()
  else svg.unpauseAnimations?.()
})
let observer
onMounted(() => {
  observer = new IntersectionObserver(([entry]) => { visible.value = entry.isIntersecting })
  observer.observe(frame.value)
})
onUnmounted(() => observer?.disconnect())

// A deterministic set of small highlights clustered along the sun's reflection.
const glints = Array.from({ length: 54 }, (_, i) => {
  const y = (i * 73 % 101) / 100
  const x = 74 + Math.sin(i * 5.3) * (2.5 + 10 * y) * Math.cos(i * 3.2)
  return {
    left: x + '%', top: (67 + 32 * y) + '%',
    width: (3 + 19 * y * y) + 'px', animationDelay: -i * .49 + 's',
    animationDuration: (2.1 + i % 6 * .57) + 's'
  }
})
</script>

<template>
  <div class="wind-scene" ref="frame" aria-hidden="true" :class="{ still: paused || !visible }">
    <picture>
      <source media="(max-width: 600px)" :srcset="small" />
      <img :src="offshore" alt="" width="1672" height="941" fetchpriority="high">
    </picture>
    <div class="reflection"><i v-for="(g,i) of glints" :key="i" :style="g"></i></div>
    <svg ref="turbine" class="windmill" viewBox="-560 -560 1120 1120" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="towerShade">
          <stop stop-color="#586a70"/><stop offset=".05" stop-color="#52636a"/>
          <stop offset=".22" stop-color="#63757e"/><stop offset=".51" stop-color="#95a2a6"/>
          <stop offset=".77" stop-color="#d8d5c7"/><stop offset=".94" stop-color="#ffedca"/><stop offset="1" stop-color="#fff7db"/>
        </linearGradient>
        <linearGradient id="shadow" x2="0" y2="1">
          <stop stop-color="#1d2b34" stop-opacity=".92"/><stop offset=".07" stop-color="#263543" stop-opacity=".24"/><stop offset=".27" stop-color="#435166" stop-opacity=".02"/><stop offset="1" stop-color="#344e53" stop-opacity=".15"/>
        </linearGradient>
        <linearGradient id="cabinShade" x1="0" x2=".92" y1=".5" y2=".32">
          <stop stop-color="#475561"/><stop offset=".42" stop-color="#77888e"/>
          <stop offset=".76" stop-color="#babcb9"/><stop offset="1" stop-color="#e5d8c0"/>
        </linearGradient>
        <linearGradient id="sunRim" x2=".1" y2="1">
          <stop stop-color="#fbe3bb"/><stop offset=".15" stop-color="#fff7e4"/><stop offset="1" stop-color="#d5c9b6"/>
        </linearGradient>
        <linearGradient id="bladeSilk" x1="0" x2="1" y1=".45" y2=".451">
          <stop stop-color="#637988"/><stop offset=".06" stop-color="#8799a2"/>
          <stop offset=".19" stop-color="#bbc4c5"/><stop offset=".42" stop-color="#e2e3db"/>
          <stop offset=".67" stop-color="#f7efd9"/><stop offset=".85" stop-color="#fdf6e4"/>
          <stop offset=".98" stop-color="#e9d4ba"/><stop offset="1" stop-color="#cead91"/>
        </linearGradient>
        <linearGradient id="bladeLight" x1="0" x2=".065" y1="1" y2="0">
          <stop stop-color="#112332" stop-opacity=".64"/><stop offset=".09" stop-color="#263743" stop-opacity=".27"/>
          <stop offset=".27" stop-color="#424f60" stop-opacity=".08"/><stop offset=".51" stop-color="#59707f" stop-opacity=".12"/>
          <stop offset=".83" stop-color="#59707f" stop-opacity=".28"/><stop offset="1" stop-color="#6e8695" stop-opacity=".37"/>
        </linearGradient>
        <linearGradient id="rootShade">
          <stop stop-color="#495861"/><stop offset=".17" stop-color="#79878c"/>
          <stop offset=".5" stop-color="#c9ccc6"/><stop offset=".93" stop-color="#f5e4c5"/><stop offset="1" stop-color="#fff6e0"/>
        </linearGradient>
        <radialGradient id="hub" cx=".76" cy=".12" r=".92">
          <stop stop-color="#fff8e0"/><stop offset=".23" stop-color="#d6d4c7"/>
          <stop offset=".5" stop-color="#a6afb0"/><stop offset=".84" stop-color="#697b84"/><stop offset="1" stop-color="#485762"/>
        </radialGradient>
        <pattern id="vents" patternUnits="userSpaceOnUse" width="2.3" height="2.5">
          <rect width="2.3" height="2.5" fill="#3d5057"/><path d="M0 .5H2.3M0 0V2.5" stroke="#a5ac9f" stroke-width=".5"/>
        </pattern>
        <path id="airfoil" d="M-10 -19 Q-10 -49 -17 -98 Q-20 -127 -15 -184 C-11 -265 -5 -368 4 -471 Q7 -519 11 -528 Q12 -529 13 -525 Q14 -518 13 -495 C14 -411 16 -294 17 -211 Q20 -142 19 -109 C18 -76 10 -63 10 -19Z"/>
        <g id="vane">
          <use href="#airfoil" fill="url(#bladeSilk)"/>
          <use href="#airfoil" fill="url(#bladeLight)"/>
          <path d="M-10 -30 Q-12 -75 -17 -99 C-21 -136 -9 -286 3 -459 Q-5 -263 -6 -148 Q-5 -87 -10 -30" fill="#455d6b" opacity=".16"/>
          <path d="M18 -138 C17 -274 12 -457 12 -520 Q13 -322 12 -218 C12 -133 8 -75 12 -51 Q18 -79 18 -138" fill="#fff8e9" opacity=".53"/>
          <path d="M-10 -19V-39 Q-10 -58 -13 -73 Q0 -58 12 -78 Q9 -51 10 -19Z" fill="url(#rootShade)" opacity=".54"/>
          <path d="M-10 -32 Q0 -29 10 -32 M-10 -26 Q0 -23 10 -26" fill="none" stroke="#344451" opacity=".48" stroke-width=".7"/>
          <path d="M-11 -27Q0 -24 11 -27V-13H-11Z" fill="url(#rootShade)" stroke="#5b6465" stroke-width=".5"/>
          <path d="M-11 -24Q0 -21 11 -24M-10 -22Q0 -19 10 -22" fill="none" stroke="#24353b" stroke-width=".95"/>
        </g>
      </defs>
      <!-- Cylindrical tower and rear of the nacelle. The rotor plane is foreshortened. -->
      <path d="M21 0H48L74 2600H-5Z" fill="url(#towerShade)"/>
      <path d="M21 0H48L74 2600H-5Z" fill="url(#shadow)"/>
      <path d="M20.6 43Q35 45 48.4 43 M18 299Q35 301 51 299 M15.2 580Q35 583 53.8 580 M12.7 827Q34 830 56.3 827" fill="none" stroke="#172c38" stroke-opacity=".45" stroke-width=".68"/>
      <g transform="skewY(-5)">
        <path d="M-2 -18 L53 -19 L76 -13 L76 14 L63 20 L25 21 L0 16Z" fill="url(#cabinShade)"/>
        <path d="M-1 9L62 10L76 7L76 14L65 21H23L1 17Z" fill="#2d414a" opacity=".52"/>
        <path d="M7 -18L50 -20L74 -16L62 -12L8 -13Z" fill="url(#sunRim)"/>
        <path d="M62 -12L74 -16L77 -12V12L63 19Z" fill="#ffebcb"/>
        <path d="M64 -10L75 -13V5L64 9Z" fill="url(#vents)"/>
        <path d="M15 -2H62 M33 -12V10 M60 -11V10 M17 -13V10" fill="none" stroke="#525f61" stroke-width=".55"/>
        <path d="M27 -18V-26L59 -27L73 -23V-16 M27 -23H59L73 -20 M42 -26V-18M59 -27V-16 M50 -19V-36M46 -35H54 M38 -19V-32" stroke="#5a6263" fill="none" stroke-width=".88"/>
        <path d="M28 -26L59 -27L73 -23" stroke="#fce2be" fill="none" stroke-width=".65"/>
        <rect x="44" y="-10" width="13" height="4" fill="url(#vents)"/><circle cx="38" cy="-32" r="1.6" fill="#d36e40"/>
        <ellipse cx="12" cy="0" rx="17.7" ry="21.2" fill="#394953"/>
      </g>
      <circle r="21.6" fill="url(#hub)"/>
      <g transform="matrix(.765 -.072 .016 1 0 0)">
        <g transform="rotate(18 0 0)">
          <animateTransform attributeName="transform" type="rotate" from="18 0 0" to="378 0 0" dur="62s" repeatCount="indefinite" />
          <use href="#vane"/>
          <use href="#vane" transform="rotate(120)"/>
          <use href="#vane" transform="rotate(240)"/>
        </g>
      </g>
      <path fill="url(#hub)" d="M-23 -2C-22 -13 -8 -20 3 -18C13 -15 15 6 7 15C-1 24 -23 13 -23 -2Z"/>
      <path d="M-7 -17C-17 -12 -18 9 -8 15M3 -18C16 -14 14 7 7 15" fill="none" stroke="#37434b" stroke-width=".64" opacity=".6"/>
      <ellipse cx="-15" cy="-1" rx="7.6" ry="9.5" fill="url(#hub)" opacity=".54"/>
    </svg>
    <div class="shade"></div>
  </div>
</template>

<style scoped>
.wind-scene,.shade,.reflection,.wind-scene picture,.wind-scene img{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.wind-scene{overflow:hidden;background:#18404a}
.wind-scene img{object-fit:cover;object-position:58% 57%}
.shade{background:linear-gradient(180deg,rgba(1,20,26,.53),transparent 24%,transparent 68%,rgba(2,22,24,.48)),linear-gradient(90deg,rgba(3,25,29,.5),rgba(3,28,33,.17) 44%,transparent 71%)}
.windmill{position:absolute;top:42%;left:72%;transform:translate(-50%,-50%);width:min(74vw,141svh);overflow:visible;isolation:isolate}
.reflection i{position:absolute;height:1px;border-radius:50%;background:#fff1cd;box-shadow:0 0 4px #fdd198;animation:gleam 3s ease-in-out infinite both}
.still .reflection i{animation-play-state:paused}
@keyframes gleam{0%,100%{opacity:0;transform:scaleX(.35)}42%{opacity:.67;transform:scaleX(1)}72%{opacity:.08}}
@media (max-aspect-ratio: 5/4){
  .windmill{width:83vw;left:76%;top:37%}
  .reflection{display:none}
  .wind-scene img{object-position:64% center}
}
@media (max-width:720px) and (orientation:portrait){
  .windmill{width:105vw;left:78%;top:26%}
  .wind-scene img{object-position:67% center}
  .shade{background:linear-gradient(180deg,rgba(2,24,30,.42),transparent 30%,rgba(1,22,29,.34) 52%,rgba(0,27,31,.63) 90%),linear-gradient(90deg,rgba(4,30,32,.35),transparent 95%)}
}
@media (prefers-reduced-motion:reduce){
  .reflection{display:none}
}
</style>
