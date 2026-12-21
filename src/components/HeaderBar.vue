<script setup>
import { onMounted, onUnmounted, ref, nextTick } from 'vue'
import { navigation } from '../content'
import Brand from './Brand.vue'
defineProps({ en: Boolean })
const emit = defineEmits(['toggle-language'])
const current = ref('')
const solid = ref(false)
const open = ref(false)
const toggle = ref()
const header = ref()
const menu = ref()
const desktop = matchMedia('(min-width: 1021px)')
const close = () => { open.value = false }
function escape() {
  if (!open.value) return
  close()
  toggle.value.focus()
}
async function toggleMenu() {
  open.value = !open.value
  if (open.value) {
    await nextTick()
    menu.value.querySelector('a').focus()
  }
}
function onFocus(e) {
  if (!header.value?.contains(e.target)) close()
}
let sections = []
function listen() {
  solid.value = window.scrollY > 36
  const active = sections.filter(s => s.getBoundingClientRect().top < window.innerHeight * .37).at(-1)
  current.value = active?.id || ''
}
onMounted(() => {
  sections = [...document.querySelectorAll('main > section[id]')]
  listen()
  addEventListener('scroll', listen, {passive:true})
  addEventListener('resize', listen)
  addEventListener('focusin', onFocus)
  desktop.addEventListener('change',close)
})
onUnmounted(() => {
  removeEventListener('scroll', listen)
  removeEventListener('resize', listen)
  removeEventListener('focusin', onFocus)
  desktop.removeEventListener('change',close)
})
</script>
<template>
  <header ref="header" :class="{ solid, open }" @keydown.esc="escape">
    <div class="bar wrap">
      <Brand @click="close" />
      <nav id="menu" ref="menu" :aria-label="en ? 'Main navigation' : '主导航'">
        <a v-for="[id,zh,name] in navigation" :key="id" :href="'#'+id" :aria-current="current===id?'location':undefined" @click="close">{{ en ? name : zh }}</a>
        <a class="compact-contact" href="#contact" @click="close">{{ en?'Contact':'联系我们' }}</a>
      </nav>
      <div class="tools">
        <button class="language" :aria-label="en?'切换为中文':'Switch to English'" @click="emit('toggle-language')">
          <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.3" ry="9.5"/><path d="M2.5 12h19"/>
          </svg>{{ en?'中文':'EN' }}
        </button>
        <a class="contact-nav" href="#contact" @click="close">{{ en?'Contact':'联系我们' }}</a>
        <button ref="toggle" class="menu-toggle" :aria-label="open?(en?'Close menu':'关闭菜单'):(en?'Open menu':'打开菜单')" :aria-expanded="open" aria-controls="menu" @click="toggleMenu"><i></i><i></i></button>
      </div>
    </div>
    <div v-if="open" class="veil" @click="close"></div>
  </header>
</template>
