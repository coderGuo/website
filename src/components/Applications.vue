<script setup>
import { computed, ref } from 'vue'
import { applications } from '../content'
import { site } from '../site'
defineProps({ en:Boolean })
defineEmits(['consult'])
const selected = ref(0)
const scene = computed(() => applications[selected.value])
let start = null
function finish(e) {
  if (!start) return
  const x = e.changedTouches[0].clientX - start.clientX
  const y = e.changedTouches[0].clientY - start.clientY
  if (Math.abs(x)>50 && Math.abs(x)>2*Math.abs(y)) {
    selected.value = (selected.value + (x>0?-1:1) + applications.length) % applications.length
  }
  start=null
}
</script>

<template>
  <section id="applications" class="places" aria-labelledby="places-title">
    <div class="wrap place-head reveal">
      <div>
        <p class="kicker">{{ site.projects.length ? (en?'Field work':'Projects') : (en?'In the field':'Applications') }}</p>
        <h2 id="places-title">{{ site.projects.length ? (en?'Selected projects':'项目案例') : (en?'Wind farm settings':'应用场景') }}</h2>
      </div>
      <div class="filters" role="group" :aria-label="en?'Select setting':'选择场景'" v-if="applications.length>1">
        <button v-for="(item,i) in applications" :key="item.id" :aria-pressed="i===selected" @click="selected=i">{{ item.title[+en] }}</button>
      </div>
    </div>
    <div class="panorama" @touchstart.passive="start=$event.touches[0]" @touchend.passive="finish">
      <Transition name="scene">
        <img :key="scene.id" :src="scene.image" :alt="scene.alt[+en]" :style="{'--focus':scene.focus}" loading="lazy" width="1536" height="510">
      </Transition>
    </div>
    <div class="wrap location-info" aria-live="polite">
      <div :key="scene.id" class="explain">
        <h3>{{ scene.title[+en] }}</h3>
        <p>{{ scene.text[+en] }}</p>
      </div>
      <ul><li v-for="step in scene.actions" :key="step[0]">{{ step[+en] }}</li></ul>
      <button class="pill border" @click="$emit('consult',scene.service,scene.title[+en])">{{ en?'Plan a project':'咨询项目' }}</button>
    </div>
  </section>
</template>

<style scoped>
.places{padding-block:var(--pad)}
.place-head{display:flex;align-items:flex-end;justify-content:space-between;gap:2rem;flex-wrap:wrap;margin-bottom:clamp(2rem,4vw,4rem)}
.filters{display:flex;flex-wrap:wrap;gap:1rem 2rem}
.filters button{font-size:1.06rem;color:var(--muted);padding:10px 0;position:relative}
.filters button[aria-pressed=true]{color:var(--pine);font-weight:600}
.filters button:after{content:'';position:absolute;inset:auto 0 0;height:2px;background:var(--pine);transform:scaleX(0);transform-origin:left;transition:transform .3s}
.filters button:is([aria-pressed=true],:hover):after{transform:scaleX(1)}
.panorama{position:relative;aspect-ratio:3;overflow:hidden;background:#cadcd5}
.panorama img{width:100%;height:100%;object-fit:cover;object-position:var(--focus);position:absolute;inset:0}
.scene-enter-active,.scene-leave-active{transition:opacity .8s,transform 1.1s}
.scene-enter-from,.scene-leave-to{opacity:0}
.scene-enter-from{transform:scale(1.05)}
.location-info{display:grid;grid-template-columns:1fr 1fr auto;gap:5%;align-items:center;padding-top:clamp(2rem,4vw,4rem)}
.explain p,li{color:var(--muted);line-height:1.85}
.explain h3{margin-bottom:1rem}
ul{padding:0;list-style:none;margin:0}
li{position:relative;padding:.35rem 0 .35rem 1rem}
li:before{content:'';position:absolute;top:1.1rem;width:5px;height:5px;border-radius:50%;left:0;background:#578577}
@media(max-width:1000px){.location-info{grid-template-columns:1fr;gap:1.5rem;justify-items:start}.panorama{aspect-ratio:2}}
@media(max-width:630px){.panorama{aspect-ratio:1.24}.place-head{gap:1rem}}
</style>
