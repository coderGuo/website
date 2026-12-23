<script setup>
import { onMounted, onUnmounted, ref, nextTick, watch } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Brand from './components/Brand.vue'
import HeaderBar from './components/HeaderBar.vue'
import WindScene from './components/WindScene.vue'
import Solutions from './components/Solutions.vue'
import Technology from './components/Technology.vue'
import Applications from './components/Applications.vue'
import Enquiry from './components/Enquiry.vue'
import { site } from './site'
import { metrics, navigation, processSteps } from './content'
import { usableEmail } from './brief'

const en = ref(false)
const root = ref()
const enquiry = ref()
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const minimal = ref(reduced.matches)
const paused = ref(false)
const hasMail = usableEmail(site.email)
let motion
function consult(i, place) { enquiry.value.show(i, place) }
function updateMotion() { minimal.value = reduced.matches }
function syncLocale() {
  document.documentElement.lang = en.value ? 'en' : 'zh-CN'
  document.title = site.name + ' | ' + (en.value ? 'Wind turbine blade inspection and repair' : '让每一片叶片，运行得更远')
}
watch(en, async () => {
  syncLocale()
  await nextTick()
  ScrollTrigger.refresh()
})
onMounted(() => {
  syncLocale()
  reduced.addEventListener('change',updateMotion)
  motion = gsap.matchMedia(root.value)
  motion.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.from('.hero-title .line > span', { yPercent:105, stagger:.1, duration:.88, ease:'power3.out' })
    gsap.from('.hero .kicker, .tagline, .hero-action', { y:16, opacity:0, delay:.15, stagger:.07, duration:.72, ease:'power2.out' })
    gsap.to('.hero-art', { yPercent:10, ease:'none', scrollTrigger:{trigger:'.hero', start:'top top',end:'bottom top',scrub:true} })
    gsap.utils.toArray('.reveal').forEach(el => {
      gsap.from(el,{y:28,opacity:0,ease:'power2.out',duration:.72,scrollTrigger:{trigger:el,start:'top 92%',once:true}})
    })
    gsap.utils.toArray('.metric').forEach((el,i) => {
      gsap.fromTo(el,{ innerText:0 },{
        innerText:metrics[i].value,snap:{innerText:1},duration:1.1,ease:'power2.out',
        scrollTrigger:{trigger:el,start:'top 93%',once:true}
      })
    })
  })
  document.fonts.ready.then(() => { if (root.value) ScrollTrigger.refresh() })
  if (location.hash) nextTick(() => {
    const anchor = document.getElementById(location.hash.slice(1))
    anchor?.scrollIntoView({behavior:'instant'})
  })
})
onUnmounted(() => {
  motion?.revert()
  reduced.removeEventListener('change', updateMotion)
})
</script>

<template>
  <div ref="root" :class="{english:en}">
    <a class="skip" href="#main">{{ en?'Skip to content':'跳至正文' }}</a>
    <HeaderBar :en="en" @toggle-language="en=!en"/>
    <main id="main">
      <section class="hero" id="top" aria-labelledby="hero-title">
        <div class="hero-art"><WindScene :paused="paused || minimal" /></div>
        <div class="wrap hero-body">
          <div class="hero-copy">
            <p class="kicker">Wind Blade Intelligence</p>
            <h1 class="hero-title" id="hero-title">
              <span class="line"><span>{{ en?'A longer life':'让每一片叶片' }}</span></span>
              <span class="line"><span>{{ en?'for every blade.':'运行得更远。' }}</span></span>
            </h1>
            <p class="tagline">{{ en?'Wind turbine blade monitoring, inspection and de-icing.':'风机叶片监测、检测与除冰一体化服务' }}</p>
            <div class="hero-action">
              <a class="pill mint" href="#solutions">{{ en?'Explore services':'探索解决方案' }}
                <svg viewBox="0 0 20 20" width="18" height="18" class="icon" aria-hidden="true"><path d="M4.5 7.4 10 13l5.5-5.6"/></svg>
              </a>
            </div>
          </div>
          <div class="hero-bottom">
            <a href="#about" class="scroll-cue"><i aria-hidden="true"></i>{{ en?'Scroll to explore':'向下探索' }}</a>
            <button v-if="!minimal" class="motion-switch" :aria-label="paused?(en?'Play animation':'播放动画'):(en?'Pause animation':'暂停动画')" @click="paused=!paused">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path v-if="paused" d="M8 5v14l11-7z"/><path v-else d="M7.5 5.8H10V18H7.5zM14 5.8h2.5V18H14z"/></svg>
            </button>
          </div>
        </div>
      </section>
      <section class="about wrap" id="about" aria-labelledby="about-title">
        <div class="intro reveal">
          <p class="kicker">{{ en?'Our focus':'About us' }}</p>
          <div>
            <h2 id="about-title">{{ en?'One blade,':'风在向前，' }}<br><span>{{ en?'a continuous record.':'我们守护每一次转动。' }}</span></h2>
            <p>{{ en?'Wind Intelligence focuses on blade monitoring, inspection and de-icing. We combine soundprint and acoustic-emission monitoring, drone and interior rover inspections, backscatter scanning and automated infrared de-icing so wind farm teams can spot early damage, locate internal and surface defects, and manage winter icing safely.':'远风科技专注于风机叶片的监测、检测与除冰。我们把声纹与声发射在线监控、无人机与内检小车协同的无人化检测、背散扫描和自动化红外除冰连成一体，帮助风场运维团队提前感知早期损伤、看清内外缺陷位置，并安全高效地应对冬季覆冰。' }}</p>
          </div>
        </div>
        <dl class="metrics">
          <div v-for="item in metrics" :key="item.label[0]">
            <dt>{{ item.label[+en] }}</dt>
            <dd><span class="metric">{{ item.value }}</span><small>{{ item.unit[+en] }}</small></dd>
          </div>
        </dl>
      </section>
      <Solutions :en="en" @consult="consult"/>
      <Technology :en="en" />
      <Applications :en="en" @consult="consult" />
      <section id="approach" class="process" aria-labelledby="process-title">
        <div class="wrap reveal">
          <p class="kicker">{{ en?'How we work':'Our process' }}</p>
          <h2 id="process-title">{{ en?'Our process':'服务流程' }}</h2>
          <ol class="steps">
            <li v-for="(step,i) in processSteps" :key="i">
              <svg class="icon" viewBox="0 0 48 48" aria-hidden="true">
                <g v-if="i===0"><path d="M8 19v10m8-17v24m8-31v38m8-31v24m8-17v10"/></g>
                <g v-else-if="i===1"><circle cx="21" cy="20" r="16"/><path d="m33 32 11 11M13 24v-5m8 5V11m8 13v-8"/></g>
                <g v-else><path d="M31 7h9v36H8V7h9M17 5h14v7H17zM16 26l6 6 11-12"/></g>
              </svg>
              <h3>{{ step.title[+en] }}</h3>
              <p>{{ step.text[+en] }}</p>
            </li>
          </ol>
        </div>
      </section>
      <section id="contact" class="contact" aria-labelledby="contact-title">
        <div class="wrap contact-layout reveal">
          <div>
            <p class="kicker">{{ en?'Contact us':'Contact' }}</p>
            <h2 id="contact-title">{{ en?'Let’s discuss':'聊聊您的' }}<br>{{ en?'your wind farm.':'风场项目。' }}</h2>
          </div>
          <div class="contact-actions">
            <p>{{ en?'Tell us about your turbines, the condition of your blades and the work you have in mind. Prepare a brief for the maintenance team.':'从风场位置、机组数量和叶片现状开始，整理一份项目需求单，方便与运维团队沟通。' }}</p>
            <div>
              <button class="pill mint" @click="consult()">{{ en?'Prepare an enquiry':'填写项目需求' }}<i class="plus" aria-hidden="true"></i></button>
              <a v-if="hasMail" class="under" :href="'mailto:'+site.email">{{ site.email }}</a>
            </div>
          </div>
        </div>
      </section>
    </main>
    <footer>
      <div class="wrap">
        <div class="end-nav">
          <Brand/>
          <nav :aria-label="en?'Footer':'页脚导航'">
            <a v-for="[id,zh,name] in navigation" :key="id" :href="'#'+id">{{ en?name:zh }}</a>
          </nav>
        </div>
        <div class="copyright">
          <span>© {{ new Date().getFullYear() }} {{ site.name }}</span>
          <a href="#top">{{ en?'Back to top':'返回顶部' }}</a>
        </div>
      </div>
    </footer>
    <Enquiry ref="enquiry" :en="en"/>
  </div>
</template>
