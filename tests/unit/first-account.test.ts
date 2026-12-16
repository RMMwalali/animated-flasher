import { describe, expect, it } from 'vitest'
import { firstAccountRefusal } from '@/lib/security/first-account'

describe('firstAccountRefusal', () => {
  it('allows the owner email, ignoring case and spaces', () => {
    expect(firstAccountRefusal(' Owner@Example.com ', { OWNER_EMAIL: 'owner@example.com', NODE_ENV: 'production' })).toBeNull()
  })
  it('refuses any other email when OWNER_EMAIL is set', () => {
    expect(firstAccountRefusal('someone@else.com', { OWNER_EMAIL: 'owner@example.com', NODE_ENV: 'development' })).toMatch(/Only the owner/)
    expect(firstAccountRefusal(undefined, { OWNER_EMAIL: 'owner@example.com' })).toMatch(/Only the owner/)
  })
  it('locks production until OWNER_EMAIL is set', () => {
    expect(firstAccountRefusal('a@b.com', { NODE_ENV: 'production' })).toMatch(/OWNER_EMAIL/)
    expect(firstAccountRefusal('a@b.com', { NODE_ENV: 'production', OWNER_EMAIL: '  ' })).toMatch(/OWNER_EMAIL/)
  })
  it('stays open for local development', () => {
    expect(firstAccountRefusal('a@b.com', { NODE_ENV: 'development' })).toBeNull()
  })
})
