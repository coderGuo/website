<script setup>
import { computed, ref } from 'vue'
import { businessLines, services } from '../content'
defineProps({ en: Boolean })
defineEmits(['consult'])
const active = ref(0)
const buttons = ref([])
const currentLine = computed(() => businessLines[active.value])
const items = computed(() => services
  .map((service, index) => ({ ...service, index }))
  .filter(item => item.line === currentLine.value.id))

function choose(i) { active.value = i }
function move(i, e) {
  const n = businessLines.length
  const target = { ArrowLeft: (i+n-1)%n, ArrowRight: (i+1)%n, Home: 0, End: n-1 }[e.key]
  if (target === undefined) return
  e.preventDefault()
  choose(target)
  buttons.value[target].focus({ preventScroll: true })
}
</script>

<template>
  <section id="solutions" class="solutions" aria-labelledby="solutions-title">
    <div class="wrap">
      <div class="service-head">
        <div>
          <p class="kicker">{{ en ? 'What we do' : 'Core business' }}</p>
          <h2 id="solutions-title">{{ en ? 'Core business lines' : '核心业务' }}</h2>
        </div>
        <p>{{ en ? 'Monitoring, inspection and de-icing along every blade.' : '从早期声纹异常、内外部缺陷到冬季覆冰的一体化技术服务。' }}</p>
      </div>

      <div class="business-tabs" role="tablist" :aria-label="en ? 'Core business lines' : '主营业务分类'">
        <button v-for="(line, i) in businessLines" :key="line.id" ref="buttons" role="tab" :id="'tab-'+line.id"
                :aria-selected="i===active" :tabindex="i===active ? 0 : -1" aria-controls="service-panel"
                @click="choose(i)" @keydown="move(i, $event)">
          <span class="tab-meta">{{ line.kicker.split(' · ')[0] }}<em>{{ line.kicker.split(' · ')[1] }}</em></span>
          <span class="tab-title">{{ line.label[+en] }}<i class="dot" aria-hidden="true"></i></span>
        </button>
      </div>

      <div id="service-panel" class="panel-wrap" role="tabpanel" tabindex="0" :aria-labelledby="'tab-'+currentLine.id">
        <Transition name="lift" mode="out-in">
          <div class="line-body" :key="currentLine.id">
            <p class="line-summary">{{ currentLine.summary[+en] }}</p>
            <div class="line-cards" :class="'count-'+items.length">
              <article v-for="item in items" :key="item.id" class="line-card">
                <div class="card-media">
                  <img :src="item.image" :alt="item.alt[+en]" loading="lazy" width="1146" height="764">
                  <span class="card-num">{{ String(item.index + 1).padStart(2, '0') }}</span>
                </div>
                <div class="card-body">
                  <h3>{{ item.title[+en] }}</h3>
                  <p class="card-text">{{ item.text[+en] }}</p>
                  <p class="report">{{ item.result[+en] }}</p>
                  <button class="consult" @click="$emit('consult', item.index)">
                    {{ en ? 'Discuss this service' : '咨询这项服务' }}
                    <svg viewBox="0 0 20 20" width="15" height="15" aria-hidden="true"><path d="M4 10h11m-4-4 4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
                  </button>
                </div>
              </article>
            </div>
          </div>
        </Transition>
      </div>
    </div>
  </section>
</template>

<style scoped>
.solutions{background:#e7eee9;padding-block:var(--pad)}
.service-head{display:flex;justify-content:space-between;align-items:end;gap:2rem;margin-bottom:clamp(2rem,4vw,3.6rem)}
.service-head>p{color:var(--muted);max-width:34ch;line-height:1.75}
.business-tabs{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:#b8cbc0;border:1px solid #b8cbc0}
.business-tabs button{display:grid;gap:.7rem;text-align:left;padding:clamp(1.2rem,2vw,1.8rem) clamp(1.2rem,2.2vw,2rem);background:#f0f5f1;color:#3d5a50;transition:background .3s,color .3s}
.business-tabs button:hover{background:#f8fcf9;color:var(--pine)}
.business-tabs button[aria-selected=true]{background:var(--pine);color:#f4fff9}
.tab-meta{display:flex;align-items:center;gap:.8rem;font:650 .78rem/1 Manrope,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#5b7c70}
.tab-meta em{font-style:normal;opacity:.85}
.business-tabs button[aria-selected=true] .tab-meta{color:var(--mint)}
.tab-title{display:flex;align-items:center;justify-content:space-between;font-size:clamp(1.45rem,2.3vw,2.2rem);font-weight:540;letter-spacing:-.02em;line-height:1.25}
.dot{width:9px;height:9px;border-radius:50%;background:#9ab2a9;transition:background .3s,box-shadow .3s}
.business-tabs button[aria-selected=true] .dot{background:var(--mint);box-shadow:0 0 0 5px #b9efcf22}
.panel-wrap{outline-offset:8px}
.line-summary{max-width:72ch;color:#335047;line-height:1.85;margin:clamp(1.6rem,3vw,2.6rem) 0 clamp(1.8rem,3vw,2.6rem);font-size:1.04rem}
.line-cards{display:grid;gap:clamp(1.3rem,2.2vw,2rem)}
.line-cards.count-1{grid-template-columns:1fr}
.line-cards.count-2{grid-template-columns:repeat(2,1fr)}
.line-cards.count-3{grid-template-columns:repeat(3,1fr)}
.line-card{display:flex;flex-direction:column;background:#f8fbf9;border:1px solid #c6d6cd;overflow:hidden}
.card-media{position:relative;aspect-ratio:3/2;overflow:hidden;background:#d6e2dc;flex:none}
.card-media img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .6s ease}
.line-card:hover .card-media img{transform:scale(1.03)}
.card-num{position:absolute;top:.9rem;left:.9rem;padding:.28rem .58rem;background:#102824d9;color:var(--mint);font:650 .74rem/1.2 Manrope,sans-serif;letter-spacing:.1em}
.card-body{display:flex;flex-direction:column;flex:1;padding:clamp(1.35rem,1.9vw,1.9rem)}
.card-body h3{font-size:clamp(1.35rem,1.8vw,1.85rem);margin-bottom:.85rem}
.card-text{color:#3f5850;line-height:1.82;font-size:.97rem}
.report{display:flex;align-items:center;gap:10px;font-size:.875rem;color:#33584d;margin:1.25rem 0 1.2rem;line-height:1.6}
.report:before{content:'';width:1.45rem;height:1px;background:currentColor;flex-shrink:0}
.consult{margin-top:auto;align-self:flex-start;display:inline-flex;align-items:center;gap:.55rem;font-size:.94rem;font-weight:560;padding:.45rem 0;border-bottom:1px solid #10282455;color:var(--pine);transition:gap .25s,border-color .25s}
.consult:hover{gap:.85rem;border-color:var(--pine)}

.count-1 .line-card{display:grid;grid-template-columns:1.08fr 1fr}
.count-1 .card-media{aspect-ratio:auto;min-height:320px}
.count-1 .card-body{padding:clamp(1.8rem,3.2vw,3.4rem);justify-content:center}
.count-1 .card-text{font-size:1.04rem}

@media(min-width:860px) and (max-width:1250px){
  .line-cards.count-3{grid-template-columns:repeat(2,1fr)}
  .count-3 .line-card:nth-child(3):last-child{grid-column:1/-1;display:grid;grid-template-columns:1fr 1fr}
  .count-3 .line-card:nth-child(3):last-child .card-media{aspect-ratio:auto;min-height:280px}
}
@media(max-width:859px){
  .service-head{display:block}
  .service-head>p{margin-top:1rem}
  .line-cards.count-2,.line-cards.count-3{grid-template-columns:1fr}
}
@media(max-width:739px){
  .business-tabs button{gap:.5rem;padding:1rem .85rem}
  .tab-meta{font-size:.68rem;letter-spacing:.06em;gap:.4rem;flex-wrap:wrap}
  .tab-title{font-size:1.35rem}
  .count-1 .line-card{display:flex;flex-direction:column}
  .count-1 .card-media{aspect-ratio:3/2;min-height:0}
  .count-1 .card-body{padding:1.35rem}
}
@media(prefers-reduced-motion:reduce){
  .card-media img,.consult,.business-tabs button{transition:none}
}
</style>
