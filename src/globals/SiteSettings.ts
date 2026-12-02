import type { GlobalConfig } from 'payload'
import { admins, anyone } from '@/access'
import { revalidateGlobal } from '@/hooks/revalidateGlobal'
import { BRAND_DEFAULTS } from '@/lib/brand'
import { resetBrandCache } from '@/lib/brand/server'

const hexColour = (v: unknown) => (v == null || v === '' || /^#[0-9a-f]{6}$/i.test(String(v).trim()) ? true : 'Use a 6-digit hex code, such as #C2621F.')
import { coordsFromMapsUrl } from '@/lib/seo/text'

/** Pin from a Google Maps link; short maps.app.goo.gl links are expanded first. */
async function pinFromLink(url: string) {
  const direct = coordsFromMapsUrl(url)
  if (direct || !/^https:\/\/(maps\.app\.goo\.gl|goo\.gl\/maps)\//.test(url)) return direct
  try {
    const res = await fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(5000) })
    return coordsFromMapsUrl(res.headers.get('location'))
  } catch {
    return null
  }
}

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Business settings',
  admin: { group: '05 Team', description: 'Your business details. Used across the website, emails and Google markup.' },
  access: { read: anyone, update: admins },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Business',
          fields: [
            { name: 'businessName', type: 'text', required: true, defaultValue: BRAND_DEFAULTS.name },
            { name: 'tagline', type: 'text', defaultValue: `Safaris and coastal journeys from ${BRAND_DEFAULTS.town}, ${BRAND_DEFAULTS.country}` },
            { type: 'row', fields: [
              { name: 'email', type: 'email' },
              { name: 'phone', type: 'text', admin: { description: 'International format, e.g. +254 7XX XXX XXX' } },
              { name: 'whatsapp', type: 'text', admin: { description: 'Number for WhatsApp, digits only with country code.' } },
            ] },
            {
              name: 'address', type: 'group',
              fields: [
                { type: 'row', fields: [{ name: 'street', type: 'text' }, { name: 'locality', type: 'text', label: 'Town', defaultValue: BRAND_DEFAULTS.town }] },
                { type: 'row', fields: [
                  { name: 'region', type: 'text', defaultValue: 'Kwale County' },
                  { name: 'postalCode', type: 'text' },
                  { name: 'country', type: 'text', defaultValue: 'KE', admin: { description: 'Two-letter code.' } },
                ] },
                {
                  name: 'googleMapsUrl', type: 'text', label: 'Google Maps link',
                  admin: { description: 'Open your business (or your exact spot) in Google Maps, press Share → Copy link, and paste it here. The map pin below fills in automatically when you save.' },
                },
                { type: 'row', fields: [
                  { name: 'lat', type: 'number', label: 'Pin latitude', defaultValue: -4.3167, admin: { step: 0.000001, description: 'Filled from the link. Or right-click the spot in Google Maps and click the numbers to copy them.' } },
                  { name: 'lng', type: 'number', label: 'Pin longitude', defaultValue: 39.5833, admin: { step: 0.000001 } },
                ] },
                { name: 'showMap', type: 'checkbox', defaultValue: true, label: 'Show a map on the Contact page', admin: { description: 'The map only loads when a visitor clicks it (no Google cookies before that).' } },
              ],
            },
            {
              name: 'hours', type: 'array', label: 'Opening hours', admin: { description: 'Optional. Leave empty to show "Enquire any time · we reply within …" instead of office hours.' },
              fields: [{ type: 'row', fields: [
                { name: 'days', type: 'select', hasMany: true, required: true, options: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] },
                { name: 'opens', type: 'text', required: true, defaultValue: '08:00' },
                { name: 'closes', type: 'text', required: true, defaultValue: '18:00' },
              ] }],
            },
            { type: 'row', fields: [
              { name: 'liveChat', type: 'checkbox', defaultValue: true, label: 'Show live chat on every page', admin: { description: 'Visitors\' messages arrive in the Inbox. While someone on the team has the Inbox open, the chat shows "online"; otherwise it asks for an email address and replies go out by email too.' } },
              { name: 'chatGreeting', type: 'text', defaultValue: 'Jambo! Ask us anything about safaris, the coast or your dates.', label: 'Chat greeting', admin: { condition: (_, s) => s?.liveChat !== false } },
            ] },
            { name: 'responseTime', type: 'text', defaultValue: 'one working day', admin: { description: 'Shown on the website and in emails: "we reply within …", e.g. 24 hours.' } },
            { name: 'social', type: 'array', label: 'Profiles on other sites', admin: { description: 'Your Google Business Profile, TripAdvisor, SafariBookings and social pages. Search engines and AI assistants use these to confirm they are all the same business.' }, fields: [{ type: 'row', fields: [
              { name: 'platform', type: 'select', required: true, options: ['google', 'tripadvisor', 'safaribookings', 'instagram', 'facebook', 'tiktok', 'youtube', 'linkedin', 'x', 'other'] },
              { name: 'url', type: 'text', required: true },
            ] }] },
          ],
        },
        {
          label: 'Brand',
          description: 'Your logo and colours, used on the website, the admin, emails and PDFs. Leave a field empty to keep the current look.',
          fields: [
            {
              name: 'brand', type: 'group', label: false,
              fields: [
                { type: 'row', fields: [
                  { name: 'logo', type: 'upload', relationTo: 'media', label: 'Logo', admin: { description: 'For light backgrounds. A PNG or SVG with a transparent background works best.' } },
                  { name: 'logoOnDark', type: 'upload', relationTo: 'media', label: 'Logo on dark backgrounds', admin: { description: 'A light version for the dark header and footer. Without one, your logo sits on a small cream panel there.' } },
                ] },
                { type: 'row', fields: [
                  { name: 'accentColor', type: 'text', label: 'Main colour', validate: hexColour, admin: { description: 'Buttons and highlights, as a hex code such as #C2621F.' } },
                  { name: 'darkColor', type: 'text', label: 'Dark colour', validate: hexColour, admin: { description: 'Text and dark sections, such as #0E2B27. Keep it dark enough to read.' } },
                ] },
              ],
            },
          ],
        },
        {
          label: 'Search & Google',
          description: 'How your website appears on Google, Bing and AI assistants. Every page and article also gets its own title and description automatically (see "Search & sharing" on each one).',
          fields: [
            {
              name: 'search', type: 'group', label: false,
              fields: [
                { type: 'row', fields: [
                  { name: 'siteName', type: 'text', label: 'Site name in search results', admin: { description: 'The name shown above your results on Google. Leave empty to use the business name.' } },
                  { name: 'alternateName', type: 'text', label: 'Also known as', admin: { description: 'The short name guests use for you (used in emails and the browser tab), e.g. "Ngina".' } },
                ] },
                { name: 'homeTitle', type: 'text', label: 'Home page title', maxLength: 70, admin: { description: 'The blue headline Google shows for your home page (about 60 characters). Leave empty for "Site name · Safaris and coastal tours from <your town>".' } },
                { name: 'defaultDescription', type: 'textarea', label: 'Home page description', maxLength: 200, admin: { description: 'Shown under your home page on Google (about 155 characters). Other pages describe themselves automatically.' } },
                { type: 'row', fields: [
                  { name: 'siteIcon', type: 'upload', relationTo: 'media', label: 'Site icon', admin: { description: 'The small square logo next to your name in Google results and browser tabs. Square PNG, at least 512×512. Leave empty to use the elephant.' } },
                  { name: 'shareImage', type: 'upload', relationTo: 'media', label: 'Default share image', admin: { description: 'Used when the home page is shared on WhatsApp or social media (1200×630). Other pages make their own.' } },
                ] },
                { type: 'collapsible', label: 'Verify ownership (Google Search Console, Bing)', admin: { initCollapsed: false }, fields: [
                  { name: 'googleVerification', type: 'text', label: 'Google verification code', admin: { description: 'Search Console → Add property → URL prefix → HTML tag. Paste only the code inside content="…", or the whole tag.' } },
                  { name: 'bingVerification', type: 'text', label: 'Bing verification code', admin: { description: 'Bing Webmaster Tools → Add site → HTML Meta Tag. Paste the code or the whole tag.' } },
                ] },
                { name: 'allowAiCrawlers', type: 'checkbox', defaultValue: true, label: 'Let AI assistants read the website (ChatGPT, Claude, Perplexity, Gemini)', admin: { description: 'Recommended: they can only recommend you if they can read your pages.' } },
                { name: 'hideFromSearch', type: 'checkbox', defaultValue: false, label: 'Hide the whole website from search engines', admin: { description: 'Only for testing or before launch. While ticked, Google and Bing are asked to drop every page.' } },
              ],
            },
          ],
        },
        {
          label: 'Payments',
          description: 'Other ways to pay, shown on each guest\'s trip page and in payment emails, next to online payment. Guests are asked to use their booking reference.',
          fields: [
            {
              name: 'bankAccounts', type: 'array', label: 'Bank accounts',
              labels: { singular: 'Bank account', plural: 'Bank accounts' },
              fields: [
                { type: 'row', fields: [
                  { name: 'label', type: 'text', required: true, admin: { description: 'e.g. "US$ account" or "KES account"' } },
                  { name: 'currency', type: 'select', required: true, defaultValue: 'USD', options: ['USD', 'KES', 'EUR', 'GBP'] },
                ] },
                { type: 'row', fields: [{ name: 'bankName', type: 'text', required: true }, { name: 'branch', type: 'text' }] },
                { type: 'row', fields: [{ name: 'accountName', type: 'text', required: true }, { name: 'accountNumber', type: 'text', required: true }] },
                { type: 'row', fields: [{ name: 'swift', type: 'text', label: 'SWIFT / BIC', admin: { description: 'For transfers from abroad.' } }, { name: 'bankCode', type: 'text', label: 'Bank / branch code' }] },
              ],
            },
            {
              name: 'mpesa', type: 'group', label: 'M-Pesa (pay directly)',
              admin: { description: 'Optional: your own Paybill or Till, for guests in Kenya. Online M-Pesa through Paystack works without this.' },
              fields: [{ type: 'row', fields: [
                { name: 'paybill', type: 'text', label: 'Paybill number' },
                { name: 'till', type: 'text', label: 'Till number (Buy Goods)' },
              ] }],
            },
            { name: 'paymentNote', type: 'textarea', label: 'Note to guests', admin: { description: 'Optional, e.g. "Please send us the transfer receipt by email or WhatsApp. International transfer fees are paid by the sender."' } },
          ],
        },
        {
          label: 'Trust',
          description: 'Licences and memberships shown on the website. Only list ones you actually hold, with the real number.',
          fields: [
            {
              name: 'trust', type: 'array', label: 'Licences & memberships',
              admin: { description: 'Shown on the Licences & memberships page, journey pages and the footer. Expired items are hidden automatically.' },
              fields: [
                { type: 'row', fields: [
                  { name: 'name', type: 'text', required: true, admin: { description: 'e.g. Tour operator licence' } },
                  { name: 'kind', type: 'select', defaultValue: 'licence', options: [
                    { label: 'Licence / permit', value: 'licence' }, { label: 'Membership', value: 'membership' }, { label: 'Certification', value: 'certification' },
                  ] },
                ] },
                { type: 'row', fields: [
                  { name: 'issuer', type: 'text', admin: { description: 'Issuing body, e.g. Tourism Regulatory Authority (TRA)' } },
                  { name: 'number', type: 'text', admin: { description: 'Licence / membership number' } },
                  { name: 'validUntil', type: 'date', admin: { date: { pickerAppearance: 'dayOnly' }, description: 'Expiry date (optional).' } },
                ] },
                { name: 'description', type: 'textarea', admin: { description: 'One or two sentences: what it means for travellers.' } },
                { name: 'certificate', type: 'upload', relationTo: 'media', admin: { description: 'Optional: a photo or PDF of the certificate. Shown as "View certificate" on the Licences page.' } },
                { name: 'url', type: 'text', admin: { description: 'Link to verify, if the body publishes one.' } },
                { name: 'sample', type: 'checkbox', defaultValue: false, admin: { description: 'Placeholder. Hidden on the live site until you untick it.' } },
              ],
            },
          ],
        },
        {
          label: 'Reviews',
          fields: [
            {
              name: 'reviews', type: 'group',
              fields: [
                { type: 'row', fields: [
                  { name: 'delayDays', type: 'number', defaultValue: 2, min: 0, admin: { description: 'Days after the trip ends before asking.' } },
                  { name: 'reminderDays', type: 'number', defaultValue: 7, min: 1, admin: { description: 'Days before the one reminder.' } },
                ] },
                {
                  name: 'platforms', type: 'array', label: 'Review links',
                  admin: { description: 'Direct "write a review" links. Guests choose any of these.' },
                  defaultValue: [
                    { name: 'Google', url: '', enabled: true },
                    { name: 'TripAdvisor', url: '', enabled: true },
                    { name: 'SafariBookings', url: '', enabled: true },
                  ],
                  fields: [{ type: 'row', fields: [
                    { name: 'name', type: 'text', required: true },
                    { name: 'url', type: 'text', admin: { description: 'Google: from Business Profile → "Ask for reviews". TripAdvisor: your listing\'s review link. SafariBookings: from your operator dashboard.' } },
                    { name: 'enabled', type: 'checkbox', defaultValue: true },
                  ] }],
                },
              ],
            },
          ],
        },
        {
          label: 'Notifications',
          fields: [
            { name: 'notifications', type: 'group', fields: [
              { name: 'teamEmails', type: 'text', admin: { description: 'Comma-separated addresses told about unassigned leads.' } },
            ] },
            { name: 'defaultDepositPercent', type: 'number', defaultValue: 30, min: 0, max: 100 },
          ],
        },
      ],
    },
  ],
  hooks: {
    beforeChange: [
      async ({ data, originalDoc }) => {
        const a = data.address ?? {}
        const changed = a.googleMapsUrl && a.googleMapsUrl !== originalDoc?.address?.googleMapsUrl
        if (changed) {
          const pin = await pinFromLink(String(a.googleMapsUrl))
          if (pin) data.address = { ...a, lat: pin.lat, lng: pin.lng }
        }
        // accept a whole <meta …> tag as well as the bare code
        for (const k of ['googleVerification', 'bingVerification'] as const) {
          const v = data.search?.[k]
          if (typeof v === 'string') data.search[k] = /content=["']([^"']+)["']/.exec(v)?.[1] ?? v.trim()
        }
        return data
      },
    ],
    afterChange: [revalidateGlobal, () => resetBrandCache()],
  },
}
