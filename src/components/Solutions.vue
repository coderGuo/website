<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { services } from '../content'
defineProps({ en: Boolean })
defineEmits(['consult'])
const stage = ref()
const active = ref(0)
const desktop = ref(false)
const buttons = ref([])
let context
let trigger

onMounted(() => {
  context = gsap.matchMedia()
  context.add('(min-width: 960px) and (min-height: 690px) and (prefers-reduced-motion: no-preference)', () => {
    desktop.value = true
    trigger = ScrollTrigger.create({
      trigger: stage.value,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: self => { active.value = Math.round(self.progress * (services.length - 1)) },
      onRefresh: self => { active.value = Math.round(self.progress * (services.length - 1)) }
    })
    return () => {
      trigger = null
      desktop.value = false
    }
  })
})
onUnmounted(() => context?.revert())

function choose(i) {
  if (!trigger) return
  const y = trigger.start + (trigger.end - trigger.start) * i / (services.length - 1)
  window.scrollTo({ top: Math.round(y), behavior: 'instant' })
  active.value = i
}
function move(i, e) {
  const n = services.length
  const target = { ArrowUp: (i+n-1)%n, ArrowDown: (i+1)%n, Home: 0, End: n-1 }[e.key]
  if (target === undefined) return
  e.preventDefault()
  choose(target)
  buttons.value[target].focus({preventScroll:true})
}
</script>

<template>
  <section id="solutions" class="solutions" ref="stage" aria-labelledby="solutions-title">
    <div class="service-frame">
      <div class="wrap">
        <div class="service-head">
          <div>
            <p class="kicker">{{ en ? 'What we do' : 'Solutions' }}</p>
            <h2 id="solutions-title">{{ en ? 'Blade services' : '解决方案' }}</h2>
          </div>
          <p>{{ en?'From the leading edge to the inner shell.':'从叶片表面，深入内部结构。' }}</p>
        </div>
        <div class="service-grid" v-if="desktop">
          <div class="service-list" role="tablist" aria-orientation="vertical" :aria-label="en?'Services':'叶片服务'">
            <button v-for="(s,i) in services" :key="s.id" ref="buttons" role="tab" :id="'tab-'+s.id"
                    :aria-selected="i===active" :tabindex="i===active ? 0 : -1" aria-controls="service-panel"
                    @click="choose(i)" @keydown="move(i,$event)">
              <span>{{ s.title[+en] }}</span>
              <i class="plus" aria-hidden="true"></i>
            </button>
          </div>
          <div id="service-panel" class="panel" role="tabpanel" tabindex="0" :aria-labelledby="'tab-'+services[active].id">
            <Transition name="dissolve">
              <img class="service-img" :key="services[active].id" :src="services[active].image" :alt="services[active].alt[+en]" loading="lazy">
            </Transition>
            <Transition name="lift" mode="out-in">
              <div class="service-copy" :key="services[active].id">
                <p>{{ services[active].text[+en] }}</p>
                <p class="report">{{ services[active].result[+en] }}</p>
              </div>
            </Transition>
            <button class="consult" @click="$emit('consult',active)">{{ en ? 'Discuss this service' : '咨询这项服务' }}</button>
          </div>
        </div>
        <div v-else class="services-static">
          <article v-for="(s,i) in services" :key="s.id">
            <img :src="s.image" :alt="s.alt[+en]" loading="lazy" width="764" height="508">
            <div>
              <h3>{{ s.title[+en] }}</h3>
              <p>{{ s.text[+en] }}</p>
              <p class="report">{{ s.result[+en] }}</p>
              <button class="consult" @click="$emit('consult', i)">{{ en ? 'Discuss this service' : '咨询这项服务' }}</button>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
<style scoped>
.solutions{background:#e7eee9}
.service-frame{padding-block:var(--pad)}
.service-head{display:flex;justify-content:space-between;align-items:end;gap:1rem;margin-bottom:clamp(2rem,5vh,4.5rem)}
.service-head>p{color:var(--muted)}
.service-grid{display:grid;grid-template-columns:32% 1fr;gap:6%;align-items:stretch}
.service-list{display:grid;grid-template-rows:repeat(4,1fr);border-top:1px solid #9ab2a9}
.service-list button{position:relative;display:flex;justify-content:space-between;align-items:center;gap:.8rem;text-align:left;color:#546d64;border-bottom:1px solid #b8cbc0;font-weight:500;font-size:clamp(1.32rem,1.93vw,2.25rem);transition:color .4s}
.service-list button::after{content:'';position:absolute;bottom:-1px;height:2px;left:0;right:0;transform-origin:left;transform:scaleX(0);background:var(--pine);transition:transform .55s}
.service-list button[aria-selected=true]::after{transform:scaleX(1)}
.service-list button[aria-selected=true],.service-list button:hover{color:var(--pine)}
.service-list button[aria-selected=true] .plus:after{transform:scaleY(0)}
.panel{position:relative;isolation:isolate;height:clamp(325px,min(37vw,55svh),650px);overflow:hidden;background:var(--pine);color:white}
.panel:after{content:'';position:absolute;inset:0;background:linear-gradient(0deg,rgba(3,27,28,.93),transparent 56%);z-index:-1}
.service-img{position:absolute;inset:0;height:100%;width:100%;object-fit:cover;z-index:-2}
.service-copy{position:absolute;inset:auto 6% 7%;line-height:1.75}
.report{display:flex;align-items:center;gap:10px;font-size:.875rem;color:#33584d}
.report:before{content:'';width:1.45rem;height:1px;background:currentColor;flex-shrink:0}
.panel .report{color:var(--mint);margin-top:.95rem;max-width:65%}
.consult{font-size:.94rem;font-weight:550;padding:.5rem 0;border-bottom:1px solid;transition:color .2s}
.panel .consult{position:absolute;right:6%;bottom:calc(7% - .48rem)}
.panel .consult:hover{color:var(--mint)}
.services-static{display:grid;gap:3.5rem}
.services-static article{display:grid;grid-template-columns:1fr 1fr;gap:4%;align-items:center}
.services-static article img{width:100%;height:auto}
.services-static article p{color:#455e55;line-height:1.85;margin:1rem 0}
.dissolve-enter-active,.dissolve-leave-active{transition:opacity .65s ease,transform .8s ease}
.dissolve-enter-from{opacity:0;transform:scale(1.04)}
.dissolve-leave-to{opacity:0}
@media(min-width:960px) and (min-height:690px) and (prefers-reduced-motion:no-preference){
  .solutions{height:310svh;scroll-margin-top:0}
  .service-frame{height:100svh;position:sticky;top:0;padding:var(--bar) 0 0;display:grid;align-items:center}
}
@media(max-width:740px){
  .service-head{display:block}
  .service-head>p{margin-top:1rem}
  .services-static article{grid-template-columns:1fr;gap:1.25rem}
}
</style>
