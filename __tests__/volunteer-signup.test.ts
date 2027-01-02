import { IDEALIST_BOARD, idealistUrlFor } from '@/data/volunteer-signup'

describe('volunteer sign-up: Idealist as the secondary path', () => {
  it('uses the specific web developer posting', () => {
    expect(idealistUrlFor('web-developer')).toContain('charity-web-developer-state-college')
  })

  it('falls back to the general Idealist board for other roles', () => {
    expect(idealistUrlFor('canva-designer')).toBe(IDEALIST_BOARD)
  })
})
