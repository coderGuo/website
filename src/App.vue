<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import drone from './assets/prepared/drone.webp'
import droneStill from './assets/prepared/drone-still.webp'
import internal from './assets/prepared/inspection_vehicle.webp'
import internalStill from './assets/prepared/inspection_vehicle-still.webp'
import inspection from './assets/prepared/inspection.webp'

gsap.registerPlugin(ScrollTrigger)
const root = ref(null)
const menuOpen = ref(false)
const active = ref(0)
const services = [
  { no: '01', en: 'EXTERNAL INSPECTION', name: '叶片外部巡检', image: drone, still: droneStill, text: '通过自主飞行与高清影像采集，识别叶片表面的侵蚀、裂纹和其他可见缺陷。让每一次巡检，都成为后续决策的可靠起点。', tag: '无人机巡检 / 缺陷识别' },
  { no: '02', en: 'INTERNAL INSPECTION', name: '叶片内部检测', image: internal, still: internalStill, text: '深入叶片内部，检查结构状态与潜在损伤，为难以直接观察的区域提供清晰的现场依据。', tag: '内部检测 / 结构评估' },
  { no: '03', en: 'LIGHTNING PROTECTION', name: '防雷系统检测', image: inspection, still: inspection, text: '关注叶片防雷系统状态，帮助运维团队及时发现隐患，制定有针对性的维护计划。', tag: '防雷检测 / 风险排查' },
  { no: '04', en: 'BLADE REPAIR', name: '叶片维修与维护', image: inspection, still: inspection, text: '从缺陷评估到现场维修，让检测结果转化为具体行动，帮助叶片保持良好运行状态。', tag: '维修规划 / 现场服务' },
]
let ctx
onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  ctx = gsap.context(() => {
    gsap.from('.hero-copy > *', { y: 24, opacity: 0, duration: .9, stagger: .12, ease: 'power3.out' })
    gsap.utils.toArray('.reveal').forEach(el => gsap.from(el, { scrollTrigger: { trigger: el, start: 'top 88%' }, y: 28, opacity: 0, duration: .8, ease: 'power2.out' }))
  }, root.value)
})
onUnmounted(() => ctx?.revert())
</script>

<template>
<div ref="root">
  <header class="header">
    <a class="brand" href="#top" aria-label="远风科技首页"><span class="brand-mark"><i></i><i></i><i></i></span><span>远风科技<small>WIND INTELLIGENCE</small></span></a>
    <nav :class="{ open: menuOpen }" aria-label="主导航">
      <a href="#about" @click="menuOpen = false">关于我们</a><a href="#solutions" @click="menuOpen = false">解决方案</a><a href="#approach" @click="menuOpen = false">服务流程</a><a href="#contact" @click="menuOpen = false">联系我们</a>
    </nav>
    <a class="header-cta" href="#contact">开始合作 <span>↗</span></a>
    <button class="menu-toggle" @click="menuOpen = !menuOpen" :aria-expanded="menuOpen" aria-label="切换导航菜单"><span></span><span></span></button>
  </header>
  <main id="top">
    <section class="hero">
      <div class="hero-photo"></div><div class="hero-shade"></div>
      <div class="hero-copy">
        <div class="eyebrow light"><span></span> WIND BLADE INTELLIGENCE</div>
        <h1>让每一片叶片<br><em>运行得更远。</em></h1>
        <p>从高空巡检到精准维护，<br>让风机叶片的每一处细节，都清晰可见。</p>
        <a class="button button-light" href="#solutions">探索解决方案 <span>↗</span></a>
      </div>
      <div class="hero-bottom"><span>为风电资产的长期价值而思考</span><span class="scroll-cue">向下探索 <b>↓</b></span><span>01 — 04</span></div>
      <div class="hero-side">INTELLIGENCE FOR EVERY BLADE</div>
    </section>
    <section id="about" class="intro section-pad">
      <div class="section-label reveal"><span>01 / 关于我们</span><span>BUILT FOR THE LONG RUN</span></div>
      <div class="intro-grid reveal"><h2>风在向前。<br><span>我们守护每一次转动。</span></h2><div><p>叶片是风机与风相遇的地方，也是值得被细致关注的地方。</p><p>我们聚焦风机叶片巡检、检测与维修，将现场作业与数据洞察连接起来，帮助运维团队更早发现问题、更从容地规划维护。</p><a class="text-link" href="#approach">了解我们的工作方式 <span>↗</span></a></div></div>
      <div class="intro-line"><span>OBSERVE</span><span>UNDERSTAND</span><span>ACT</span><span>↗</span></div>
    </section>
    <section id="solutions" class="solutions section-pad">
      <div class="section-label reveal"><span>02 / 解决方案</span><span>FROM INSPECTION TO ACTION</span></div>
      <div class="solutions-heading reveal"><div><p class="kicker">ONE BLADE. A COMPLETE VIEW.</p><h2>从发现问题，<br>到解决问题。</h2></div><p>面向叶片运维的不同场景，<br>提供贯穿检测与维护的服务。</p></div>
      <div class="solution-layout reveal">
        <div class="service-list" role="tablist" aria-label="解决方案">
          <button v-for="(service, index) in services" :key="service.no" role="tab" :aria-selected="active === index" :class="{ selected: active === index }" @click="active = index"><span class="service-no">{{ service.no }}</span><span class="service-title">{{ service.name }}<small>{{ service.en }}</small></span><span class="service-arrow">↗</span></button>
        </div>
        <div class="service-detail" role="tabpanel"><div class="detail-image"><picture><source media="(prefers-reduced-motion: reduce)" :srcset="services[active].still"><img :src="services[active].image" :alt="services[active].name" loading="lazy"></picture><div class="image-index">{{ services[active].no }} <span>/ 04</span></div><span class="image-caption">WIND BLADE SERVICES</span></div><div class="detail-copy"><div><span>{{ services[active].tag }}</span><h3>{{ services[active].name }}</h3></div><p>{{ services[active].text }}</p><a href="#contact" class="round-arrow" aria-label="联系咨询">↗</a></div></div>
      </div>
    </section>
    <section id="approach" class="approach section-pad">
      <div class="section-label reveal"><span>03 / 服务流程</span><span>CLARITY AT EVERY STEP</span></div>
      <div class="approach-top reveal"><h2>把现场信息，<br><span>变成明确行动。</span></h2><p>从现场到决策，我们关注的不只是发现缺陷，更是如何让每一条信息发挥价值。</p></div>
      <div class="steps reveal"><article><span>01 / 采集</span><h3>看得见</h3><p>针对叶片外部、内部及防雷系统开展检测，获取现场信息。</p></article><article><span>02 / 分析</span><h3>看得清</h3><p>整理巡检数据与缺陷记录，辅助评估叶片状态和维护重点。</p></article><article><span>03 / 行动</span><h3>做得到</h3><p>结合实际情况规划维修与维护，让发现的问题得到跟进。</p></article></div>
    </section>
    <section class="statement"><div class="statement-bg"></div><div class="statement-content reveal"><p>FOR THE LIFE OF EVERY BLADE</p><h2>每一次转动，<br>都值得被认真守护。</h2><a class="button button-light" href="#contact">与我们聊聊 <span>↗</span></a></div><div class="statement-foot">WIND / TECHNOLOGY / SERVICE <span>向风而行，行稳致远</span></div></section>
    <section id="contact" class="contact section-pad"><div class="section-label reveal"><span>04 / 联系我们</span><span>LET’S START A CONVERSATION</span></div><div class="contact-grid reveal"><h2>一起，让风<br><span>走得更远。</span></h2><div><p>无论是叶片巡检、检测还是维修需求，我们期待了解您的项目。</p><a class="contact-link" href="mailto:contact@example.com">联系业务团队 <span>↗</span></a><small>邮箱为示例地址，正式上线前请替换。</small></div></div></section>
  </main>
  <footer><a class="brand footer-brand" href="#top"><span class="brand-mark"><i></i><i></i><i></i></span><span>远风科技<small>WIND INTELLIGENCE</small></span></a><p>专注风机叶片，服务每一次转动。</p><div><span>© 2026 远风科技 · 品牌名称待定</span><a href="#top">返回顶部 ↑</a></div></footer>
</div>
</template>

