<script setup>
import { ref } from 'vue'
import { technology } from '../content'
defineProps({en:Boolean})
const selected = ref(0)
const points = [[20.8,69],[43.9,53.4],[64.7,36.4]]
const sensorDots = [[122,325.7],[138,317.4],[154,311.4],[170,302.8]]
</script>
<template>
  <section id="technology" class="technical" aria-labelledby="tech-title">
    <div class="wrap tech-wrap">
      <div class="tech-text">
        <p class="kicker">{{ en ? 'Our methods' : 'Technology' }}</p>
        <h2 id="tech-title">{{ en ? 'A closer look' : '核心技术' }}</h2>
        <div class="detail-list">
          <div v-for="(t,i) in technology" :key="i">
            <button @click="selected=i" :aria-expanded="selected===i" :aria-disabled="selected===i" :aria-controls="'detail-'+i">
              {{ t.title[+en] }} <i class="plus" aria-hidden="true"></i>
            </button>
            <div class="answer" :id="'detail-'+i" :aria-hidden="selected!==i"><p>{{ t.text[+en] }}</p></div>
          </div>
        </div>
      </div>
      <figure class="blueprint">
        <svg viewBox="0 0 660 470" fill="none" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
          <defs>
            <pattern id="plot" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".8" fill="#bde0cd" opacity=".27"/></pattern>
            <linearGradient id="shell" x1=".38" y1=".17" x2=".67" y2=".77">
              <stop stop-color="#ecfff2" stop-opacity=".65"/><stop offset=".2" stop-color="#b5e3cf" stop-opacity=".36"/><stop offset=".7" stop-color="#91bcab" stop-opacity=".04"/><stop offset=".91" stop-color="#ccfbe7" stop-opacity=".5"/><stop offset="1" stop-color="#60867a" stop-opacity=".13"/>
            </linearGradient>
            <radialGradient id="sweep"><stop stop-color="#8ce5bf" stop-opacity=".24"/><stop offset="1" stop-color="#8ce5bf" stop-opacity="0"/></radialGradient>
          </defs>
          <path fill="url(#plot)" d="M0 0H660V470H0Z"/>
          <g stroke="#8ab3a6" stroke-width=".7" opacity=".68">
            <path d="M45 381L623 94M92 444L18 315M583 72L632 147" stroke-dasharray="6 7"/>
            <path d="M114 438L637 163M107 432L121 445M631 156L643 170M123 439L87 373M633 163L608 113" stroke-dasharray="3 4"/>
            <circle cx="82" cy="366" r="71"/><circle cx="82" cy="366" r="64" stroke-dasharray="1 5"/>
          </g>
          <g stroke="#cef0e1">
            <path d="M60 337C114 298 137 259 208 246C367 210 503 124 608 98Q614 97 611 101Q468 207 268 339Q225 364 179 371Q134 376 101 394Z" fill="url(#shell)" stroke-width="1.5"/>
            <path d="M63 336C162 274 213 302 348 230L603 102M98 392C176 346 225 353 298 304L599 109M84 355C197 287 224 317 361 234L606 101" opacity=".8"/>
            <path d="M60 337L608 98M101 395L609 100" stroke-dasharray="4 5" stroke-opacity=".48"/>
            <path d="M81 344L408 198L397 230L96 377Z" fill="#8fccb3" fill-opacity=".12" stroke-width="1.15"/>
            <g class="sensor-points" :class="{active:selected===0}" stroke="none">
              <circle v-for="([x,y],i) in sensorDots" :key="i" :cx="x" :cy="y" r="3.2" fill="#b9efcf"/>
            </g>
            <g class="rover" :class="{active:selected===1}" transform="translate(240 272) rotate(-24)">
              <rect x="-17" y="-11" width="34" height="15" rx="2" fill="#183832" stroke="#b9efcf" stroke-width="1.6"/>
              <path d="M-5 -11V-22h10v11" stroke="#b9efcf" stroke-width="1.5"/>
              <circle cx="-10" cy="8" r="5.5" fill="#102824" stroke="#b9efcf" stroke-width="1.6"/>
              <circle cx="10" cy="8" r="5.5" fill="#102824" stroke="#b9efcf" stroke-width="1.6"/>
            </g>
            <path d="M96 340L405 200" stroke="#b9efcf" stroke-width="1.3" stroke-dasharray="4 5" opacity=".8" class="rover-path" :class="{active:selected===1}"/>
            <path d="M75 356L405 210M103 328L110 384M148 309L159 346M216 274L232 311M316 232L326 267" opacity=".49"/>
            <g stroke-width=".88" opacity=".57">
              <path v-for="i in 15" :key="i" :transform="'translate('+(96+i*31)+' '+(316-i*13.7)+') scale('+(1-i*.05)+')'" d="M0 0Q39 12 48 60Q30 51 0 0Z"/>
            </g>
            <path d="M152 266C169 257 188 250 208 246Q316 220 430 166" stroke-width="2" :class="{lit:selected===2}"/>
            <ellipse cx="427" cy="171" rx="42" ry="13" transform="rotate(-20 427 171)" fill="#ffb66e" stroke="none" :opacity="selected===2 ? .42 : .16"/>
            <ellipse cx="81" cy="365" rx="26" ry="38" transform="rotate(-35 81 365)" stroke-width="2" fill="#183832"/>
            <ellipse cx="81" cy="365" rx="21" ry="33" transform="rotate(-35 81 365)" stroke-dasharray="1 5" stroke-width="2.4"/>
            <ellipse cx="81" cy="365" rx="16" ry="28" transform="rotate(-35 81 365)" fill="#102824"/>
            <path d="M69 360L99 373L94 380L68 369Z" stroke-width=".7" opacity=".7"/>
            <path d="M557 114L608 98Q614 97 611 101L573 129Z"/>
            <ellipse cx="81" cy="365" rx="28" ry="40" transform="rotate(-35 81 365)" :class="{lit:selected===0}" stroke-width="1.4" fill="none"/>
          </g>
          <g v-for="([x,y],i) in points" :key="i" :transform="'translate('+6.6*x+' '+4.7*y+')'" :opacity="selected===i ? 1 : .4">
            <circle v-if="selected===i" r="72" fill="url(#sweep)"/>
            <path v-if="selected===i" d="M0 -20V-54L-21 -76H-42" stroke="#b9ffda" stroke-width="1.3"/>
          </g>
        </svg>
        <button v-for="([x,y],i) in points" :key="i" class="probe" :style="{left:x+'%',top:y+'%'}" :aria-label="technology[i].part[+en]" :aria-pressed="selected===i" @click="selected=i"></button>
        <figcaption aria-live="polite">{{ technology[selected].part[+en] }}</figcaption>
      </figure>
    </div>
  </section>
</template>
<style scoped>
.technical{color:#f5fff9;background:radial-gradient(ellipse at 70% 50%,#214940,#102c27 60%,#102824);padding-block:var(--pad)}
.kicker{color:var(--mint)}
.tech-wrap{display:grid;grid-template-columns:36% 56%;gap:8%;align-items:center}
.detail-list{margin-top:clamp(2rem,4vw,4rem);border-top:1px solid #ffffff36}
.detail-list>div{border-bottom:1px solid #ffffff36}
.detail-list button{display:flex;width:100%;align-items:center;justify-content:space-between;gap:1rem;text-align:left;font-size:clamp(1.16rem,1.6vw,1.66rem);padding:1.5rem 0;font-weight:500}
.detail-list :is(button:hover,button[aria-expanded=true]){color:var(--mint)}
.sensor-points circle{opacity:.5;transition:opacity .3s}
.sensor-points.active circle{opacity:1}
.rover{opacity:.45;transition:opacity .3s}
.rover.active,.rover-path.active{opacity:1}
.rover-path{opacity:.3}
.detail-list button[aria-expanded=true] .plus:after{transform:scaleY(0)}
.answer{display:grid;grid-template-rows:0fr;transition:grid-template-rows .45s}
.answer[aria-hidden=false]{grid-template-rows:1fr}
.answer p{min-height:0;overflow:hidden;color:#c4d7cf;line-height:1.9}
.answer p:after{content:'';height:1.6rem;display:block}
.blueprint{margin:0;position:relative}
.blueprint svg{width:100%;display:block}
.lit{fill:#a2fdca;fill-opacity:.38;stroke:#a2fdca;stroke-width:2.8}
.probe{position:absolute;transform:translate(-50%,-50%);width:46px;height:46px;border-radius:50%;display:grid;place-items:center}
.probe::before,.probe::after{content:'';position:absolute;width:10px;height:10px;border-radius:50%;background:#fff;box-shadow:0 0 0 4px #10282480}
.probe::after{width:25px;height:25px;background:transparent;border:1px solid #d7f9eeaa;box-shadow:none;transition:transform .4s}
.probe[aria-pressed=true]::before{background:#a6ffd0;box-shadow:0 0 0 6px #529775,0 0 0 13px #a6ffd033}
.probe[aria-pressed=true]::after,.probe:hover::after{transform:scale(1.45);border-color:#a6ffd0}
figcaption{position:absolute;bottom:3%;right:0;color:var(--mint);font-size:.94rem;letter-spacing:.07em}
@media(max-width:880px){.tech-wrap{grid-template-columns:1fr;gap:2rem}.blueprint{width:min(100%,570px);margin:auto}}
</style>
