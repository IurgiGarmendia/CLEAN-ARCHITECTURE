import { describe, it, expect } from 'vitest'
import { isHealthy } from '../../src/shared/health'

describe('isHealthy', () => {
  it('returns status ok and a valid ISO timestamp', () => {
    const h = isHealthy()
    expect(h.status).toBe('ok')
    // timestamp should be an ISO string parseable by Date
    expect(() => new Date(h.timestamp)).not.toThrow()
    expect(new Date(h.timestamp).toISOString()).toBe(h.timestamp)
  })
})
