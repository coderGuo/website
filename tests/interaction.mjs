// Production bundle smoke checks in an isolated DOM. This does not measure pixels or paint.
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { JSDOM, VirtualConsole } from 'jsdom'

const read = file => readFileSync('dist/' + file,'utf8')
const page = read('index.html')
const script = page.match(/<script[^>]+src="([^"]+)"/)[1]
const base = 'https://local.test/'
const bundle = read(script).replaceAll('import.meta.url', JSON.stringify(new URL(script,base).href))
const tick = () => new Promise(resolve => setTimeout(resolve, 25))
async function until(check) {
  for (let i = 0; i < 50; i++) {
    if (check()) return
    await new Promise(resolve => setTimeout(resolve, 30))
  }
  assert.ok(check(), 'DOM condition not reached within timeout')
}
async function exercise(width,height,reduced=false) {
  const errors=[]
  const events = new VirtualConsole()
  for (const type of ['jsdomError','error']) events.on(type,e => errors.push(e))
  const dom = new JSDOM(page,{url:base,runScripts:'outside-only',pretendToBeVisual:true,virtualConsole:events})
  const w = dom.window
  const doc = w.document
  const find = s => doc.querySelector(s)
  const list = s => [...doc.querySelectorAll(s)]
  let copied=''
  w.innerWidth=width
  w.innerHeight=height
  w.navigator.clipboard={writeText:async text => { copied=text }}
  w.IntersectionObserver=class { observe(){} disconnect(){} }
  w.matchMedia = query => {
    const m = new w.EventTarget()
    m.matches = !query.includes('pointer:') && (!query.includes('motion: reduce') || reduced)
      && (!query.includes('motion: no-preference') || !reduced)
      && width >= Number(query.match(/min-width:\s*(\d+)/)?.[1] || 0)
      && height >= Number(query.match(/min-height:\s*(\d+)/)?.[1] || 0)
    return m
  }
  w.scrollTo = (x,y) => { w.scrollY=w.pageYOffset=Number(y ?? x.top ?? 0) }
  doc.fonts={ready:Promise.resolve()}
  Object.assign(w.HTMLDialogElement.prototype,{
    showModal(){this.setAttribute('open','')},close(){this.removeAttribute('open')}
  })
  try {
    w.eval(bundle)
    await tick()
    assert.match(find('h1').textContent,/让每一片叶片运行得更远/)
    for(const a of list('a[href^="#"]')) assert.ok(doc.getElementById(a.hash.slice(1)), a.outerHTML)
    for(const i of list('img')) assert.ok(existsSync('dist/'+new URL(i.src).pathname), i.src)
    assert.deepEqual(list('main > section').map(el=>el.id),['top','about','solutions','technology','applications','approach','contact'])
    assert.equal(!!find('.motion-switch'),!reduced)
    const rotor = find('.windmill animateTransform')
    assert.equal(rotor.getAttribute('type'),'rotate')
    assert.deepEqual(rotor.getAttribute('from').split(' ').slice(1), ['0','0'])
    assert.deepEqual(rotor.getAttribute('to').split(' ').slice(1), ['0','0'])
    assert.equal(rotor.parentElement.querySelectorAll('use').length,3)
    if(!reduced) {
      find('.motion-switch').click()
      await tick()
      assert.ok(find('.wind-scene.still'))
    }
    if(width<1021) {
      find('.menu-toggle').click()
      await tick()
      assert.equal(find('.menu-toggle').getAttribute('aria-expanded'),'true')
      find('#menu a').dispatchEvent(new w.KeyboardEvent('keydown',{key:'Escape',bubbles:true}))
      await tick()
      assert.equal(find('.menu-toggle').getAttribute('aria-expanded'),'false')
    }
    const tabs = list('[role=tab]')
    assert.equal(tabs.length,3)
    assert.equal(list('.line-card').length,2)
    tabs[1].click()
    await until(() => list('.line-card').length === 3)
    assert.equal(tabs[1].getAttribute('aria-selected'),'true')
    assert.ok(list('.line-card img').some(img=>img.alt.includes('小车')))
    tabs[1].dispatchEvent(new w.KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true}))
    await until(() => list('.line-card').length === 1)
    assert.equal(doc.activeElement.id,'tab-deicing')
    find('.line-card .consult').click()
    await tick()
    assert.ok(find('dialog[open]'))
    assert.ok(find('dialog select').selectedOptions[0].textContent.includes('除冰'))
    find('dialog .close').click()
    assert.ok(!find('dialog[open]'))
    list('.probe')[2].click()
    await tick()
    assert.equal(find('.blueprint figcaption').textContent,'外表面扫描与加热区')
    assert.equal(list('.detail-list button')[2].getAttribute('aria-expanded'),'true')
    if(list('.filters button').length===2 && list('.filters button')[1].textContent==='山地风场') {
      list('.filters button')[1].click()
      await tick()
      assert.equal(find('.explain h3').textContent,'山地风场')
      find('.location-info button').click()
      await tick()
      assert.ok(find('dialog select').selectedOptions[0].textContent.includes('除冰'))
      assert.equal(find('dialog .context').textContent,'山地风场')
    } else {
      find('.contact-actions button').click()
      await tick()
    }
    assert.ok(find('dialog[open]'))
    const field = find('dialog textarea')
    field.value='需检查三台风机'
    field.dispatchEvent(new w.Event('input',{bubbles:true}))
    find('dialog form').dispatchEvent(new w.Event('submit',{cancelable:true}))
    await tick()
    assert.ok(find('dialog .summary').value.includes('需检查三台风机'))
    find('.actions button').click()
    await tick()
    assert.ok(copied.includes('需检查三台风机'))
    find('dialog .close').click()
    assert.ok(!find('dialog[open]'))
    find('.language').click()
    await tick()
    assert.equal(doc.documentElement.lang,'en')
    assert.match(find('h1').textContent,/for every blade/)
    assert.ok(list('.business-tabs button').some(b=>b.textContent.includes('De-icing')))
    assert.ok(!find('[href*="example.com"]'))
    assert.equal(errors.length,0,errors.map(e=>String(e.stack||e)).join('\n'))
    console.log('PASS DOM',width,height,reduced?'reduced motion':'standard motion')
  } finally { w.close() }
}
for(const args of [[1440,900],[1024,650],[390,844],[360,740,true],[1366,768,true]]) await exercise(...args)
