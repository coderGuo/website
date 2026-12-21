// Publish only verified client information. Values left empty never appear as company claims.
export const site = {
  name: '远风科技',
  nameEn: 'WIND INTELLIGENCE',
  email: (import.meta.env.VITE_CONTACT_EMAIL || '').trim(),
  // Optional replacements for the three scope counts, e.g. { value: 8, unit: ['座', ''], label: ['服务风场', 'Wind farms served'] }.
  metrics: [],
  // Optional approved project case studies. See README for the bilingual data structure.
  projects: []
}
