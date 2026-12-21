<script setup>
import { ref, computed, nextTick } from 'vue'
import { site } from '../site'
import { services } from '../content'
import { mailLink, prepareBrief, usableEmail } from '../brief'

const props = defineProps({ en: Boolean })
const dialog = ref()
const choice = ref(-1)
const scenario = ref('')
const details = ref('')
const reply = ref('')
const review = ref(false)
const status = ref('')
const message = ref()
const summary = ref()
const canEmail = usableEmail(site.email)

const brief = computed(() => prepareBrief({
  service: services[choice.value]?.title[+props.en] || (props.en?'General enquiry':'综合咨询'),
  scenario: scenario.value, details: details.value, reply: reply.value, en: props.en
}))

function show(i=-1, place='') {
  if (dialog.value.open) return
  choice.value = i
  scenario.value = place
  status.value = ''
  review.value = false
  dialog.value.showModal()
}
async function setReview(value) {
  if (value && !details.value.trim()) {
    message.value.setCustomValidity(props.en ? 'Please describe your project.' : '请填写项目需求。')
    message.value.reportValidity()
    return
  }
  status.value = ''
  review.value = value
  await nextTick()
  if (value) summary.value.focus()
  else message.value.focus()
  dialog.value.scrollTop=0
}

async function copy() {
  try {
    await navigator.clipboard.writeText(brief.value.body)
    status.value = props.en ? 'Copied to clipboard.' : '已复制需求单。'
  } catch {
    summary.value.focus()
    summary.value.select()
    status.value = props.en ? 'Text selected. Copy it with your device controls.' : '已选中全文，请使用设备的复制功能。'
  }
}
function download() {
  const link = document.createElement('a')
  link.href = URL.createObjectURL(new Blob(['\uFEFF', brief.value.body], {type:'text/plain;charset=utf-8'}))
  link.download = props.en?'wind-service-enquiry.txt':'风机叶片服务需求单.txt'
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 2000)
}
defineExpose({show})
</script>
<template>
  <dialog ref="dialog" aria-labelledby="enquiry-title" @click.self="dialog.close()">
    <div class="sheet">
      <button class="close" :aria-label="en?'Close':'关闭'" @click="dialog.close()"><i class="plus"></i></button>
      <p class="kicker">{{ en ? 'Get in touch' : 'Contact' }}</p>
      <h2 id="enquiry-title">{{ review ? (en?'Your project brief':'项目需求单') : (en?'Plan your project':'项目咨询') }}</h2>
      <form v-if="!review" @submit.prevent="setReview(true)">
        <p v-if="scenario" class="context">{{ scenario }}</p>
        <label>{{ en?'Service':'服务类型' }}
          <select v-model="choice" autofocus>
            <option :value="-1">{{ en?'General enquiry':'综合咨询' }}</option>
            <option v-for="(s,i) in services" :key="s.id" :value="i">{{ s.title[+en] }}</option>
          </select>
        </label>
        <label>{{ en?'Project requirements':'项目需求' }}
          <textarea v-model="details" ref="message" required maxlength="900" rows="4" @input="message.setCustomValidity('')" :placeholder="en?'Location, turbine count, issues and preferred dates':'风场位置、机组数量、叶片状况与期望时间等'"></textarea>
        </label>
        <label>{{ en?'Your contact details (optional)':'联系方式（选填）' }}
          <input v-model="reply" type="text" maxlength="120" :placeholder="en?'Email or phone':'邮箱或电话'">
        </label>
        <p class="note">{{ canEmail ? (en?'Review your brief before opening your email app.':'生成需求单后，可核对内容并在邮件应用中发送。') : (en?'You can copy or download this brief. No details are sent online.':'可复制或下载需求单，填写的内容仅保留在当前页面。') }}</p>
        <button class="pill dark" type="submit">{{ en?'Prepare brief':'生成需求单' }}</button>
      </form>
      <div v-else>
        <textarea class="summary" ref="summary" readonly :value="brief.body" :aria-label="en?'Project brief':'需求单内容'" rows="9"></textarea>
        <p class="note">{{ canEmail ? (en?'Send the message from your email app.':'请在邮件应用中确认并发送。') : (en?'Prepared on your device. No message has been sent.':'需求单已在本机生成，尚未发送。') }}</p>
        <div class="actions">
          <a v-if="canEmail" class="pill dark" :href="mailLink(site.email,brief)">{{ en?'Open email':'撰写邮件' }}</a>
          <button class="pill" :class="canEmail?'border':'dark'" @click="copy">{{ en?'Copy':'复制需求单' }}</button>
          <button class="pill border" @click="download">{{ en?'Download':'下载文本' }}</button>
          <button class="under" @click="setReview(false)">{{ en?'Edit':'返回编辑' }}</button>
        </div>
        <p class="note" role="status">{{ status }}</p>
      </div>
    </div>
  </dialog>
</template>
<style scoped>
dialog{padding:0;border:none;background:var(--paper);color:var(--pine);width:min(92vw,592px);max-height:91svh;border-radius:10px;overscroll-behavior:contain}
dialog::backdrop{background:#071b1ab8;backdrop-filter:blur(7px)}
.sheet{padding:clamp(1.5rem,4.8vw,3.2rem);position:relative}
.close{position:absolute;top:1rem;right:1rem;width:44px;height:44px;display:grid;place-items:center;transform:rotate(45deg)}
h2{font-size:clamp(1.8rem,3vw,2.75rem);margin:0 0 1.8rem}
.context{font-size:.95rem;margin-bottom:1rem}
label{display:block;font-size:.94rem;margin-bottom:1.2rem}
input,select,textarea{display:block;border:1px solid #b1c2ba;width:100%;border-radius:4px;padding:.75rem;font-size:1rem;font-family:inherit;line-height:1.6;margin-top:.42rem;color:var(--pine);background:#fff}
select{appearance:none;padding-right:2.5rem;background:#fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath fill='none' stroke='%23102824' stroke-width='1.5' d='M4 7l6 6 6-6'/%3E%3C/svg%3E") no-repeat right 1rem center/1.1rem}
textarea{resize:vertical}
.note{font-size:.875rem;line-height:1.65;color:var(--muted);margin:1rem 0}
.actions{display:flex;flex-wrap:wrap;gap:1rem;align-items:center}
.actions .pill{padding:0 1.25rem;min-height:46px}
</style>
