/**
 * Who may create the first back-office account on an empty database.
 *
 * Payload shows a public "Create first user" screen until an account exists,
 * so on a fresh database anyone who finds /admin could claim it. OWNER_EMAIL
 * names the one email allowed to do that. In production the screen stays
 * locked until OWNER_EMAIL is set; locally it is open, as before.
 *
 * Returns a plain-words reason to refuse, or null to allow.
 */
export function firstAccountRefusal(email: unknown, env: Record<string, string | undefined>): string | null {
  const owner = env.OWNER_EMAIL?.trim().toLowerCase()
  if (owner) {
    const given = typeof email === 'string' ? email.trim().toLowerCase() : ''
    return given === owner ? null : 'Only the owner can create the first account. Use the email set as OWNER_EMAIL in the hosting settings.'
  }
  if (env.NODE_ENV === 'production') {
    return 'The first account is locked. In Vercel: Settings, Environment Variables, add OWNER_EMAIL with your email, redeploy, then try again.'
  }
  return null
}
