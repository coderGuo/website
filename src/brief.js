export function usableEmail(address) {
  return !!address && /^[^@\s?&<>:]+@[^@\s?&<>:]+\.[a-z]{2,}$/i.test(address)
    && !/@(?:.*\.)?example\.(com|org|net)$/i.test(address)
}

export function prepareBrief({service, scenario, details, reply, en}) {
  const title = (en ? 'Blade service enquiry — ' : '风机叶片服务咨询 · ') + service
  const body = [
    title,
    scenario && (en ? 'Setting — ' : '风场环境　') + scenario,
    (en ? 'Project requirements' : '项目需求') + '\n' + details.trim(),
    reply.trim() && (en ? 'Contact — ' : '联系方式　') + reply.trim()
  ].filter(Boolean).join('\n\n')
  return { title, body }
}

export function mailLink(email, brief) {
  if (!usableEmail(email)) return ''
  return 'mailto:' + email + '?subject=' + encodeURIComponent(brief.title) + '&body=' + encodeURIComponent(brief.body)
}
