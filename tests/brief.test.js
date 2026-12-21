import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mailLink, prepareBrief, usableEmail } from '../src/brief.js'

test('Unset and example addresses cannot receive enquiries', () => {
  for (const address of ['', 'contact@example.com','a@b.example.org','bad','a@b.co?bcc=z@site.cn']) {
    assert.equal(usableEmail(address), false)
    assert.equal(mailLink(address,{}), '')
  }
})
test('Brief trims input, records the chosen service, and omits empty contact fields', () => {
  const result = prepareBrief({service:'内部检测',scenario:'山地风场',details:'  复查\n3 号机  ',reply:' ',en:false})
  assert.equal(result.body, '风机叶片服务咨询 · 内部检测\n\n风场环境　山地风场\n\n项目需求\n复查\n3 号机')
})
test('Chinese and English text stays in the intended mail fields', () => {
  const result = prepareBrief({service:'Inspection & testing',scenario:'',details:'123?cc=x&body=叶片 #9',reply:'dispatch',en:true})
  const url = new URL(mailLink('a@wind.test',result))
  assert.deepEqual([...url.searchParams.keys()],['subject','body'])
  assert.equal(url.searchParams.get('body'),result.body)
  assert.equal(url.searchParams.get('subject'),result.title)
  assert.ok(result.body.endsWith('Contact — dispatch'))
})
