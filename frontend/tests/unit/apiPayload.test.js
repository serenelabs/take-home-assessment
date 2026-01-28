import { describe, expect, it } from 'vitest'
import { unwrapPayload } from '../../src/utils/apiPayload'

describe('unwrapPayload', () => {
  it('returns arrays as-is', () => {
    expect(unwrapPayload([1, 2, 3])).toEqual([1, 2, 3])
  })

  it('unwraps { data: [...] }', () => {
    expect(unwrapPayload({ success: true, data: ['a'] })).toEqual(['a'])
  })

  it('unwraps { data: object }', () => {
    expect(unwrapPayload({ data: { a: 1 } })).toEqual({ a: 1 })
  })

  it('returns null for nullish', () => {
    expect(unwrapPayload(null)).toBeNull()
    expect(unwrapPayload(undefined)).toBeNull()
  })
})
