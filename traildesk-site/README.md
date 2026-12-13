# Traildesk website

The marketing website for Traildesk. It is a single static page (HTML and CSS, no JavaScript, no cookies, no tracking) and is separate from the safari website app in the rest of this repository.

## Putting it online (Vercel)

1. In Vercel, choose **Add New → Project** and pick this same GitHub repository.
2. Under **Root Directory**, choose `traildesk-site`.
3. Set **Framework Preset** to **Other**. Leave the build and output settings empty.
4. Click **Deploy**. It needs no environment variables.

Every change merged into `main` updates it automatically. When the traildesk.co.ke domain is registered, add it under the project's **Domains** settings.

## Brand

| Name | Hex | Use |
|---|---|---|
| Ocean | `#0e3b43` | Header, hero, contact band, headings on light backgrounds |
| Shallow | `#cfe3e2` | Soft section backgrounds |
| Paper | `#f7f8f6` | Page background |
| Ochre | `#e0a42b` | The trail, buttons (always with Ink text), highlights |
| Ink | `#14211f` | Body text |

- **Type:** Schibsted Grotesk for headings and Atkinson Hyperlegible for body text, which is easy to read on phones. Both are self-hosted under the SIL Open Font License (see `fonts/`).
- **Voice:** one coast business talking to another. Short and plain, with no tech words.
- **Signature:** a dotted trail that joins the booking stops (Enquiry, Quote accepted, Deposit paid, My trip). It is drawn once as the page loads.
- Ochre is never used as text on a light background, because the contrast is too low.

## Screenshots

The images in `img/` are real screens from the demonstration installation ("Kaskazi Coast Safaris", a fictional operator) with sample data. Never use a real guest's details in a screenshot.

## Content rules

The page shows no prices and never uses the word "free". It names no clients, reviews or awards we don't have, and it only describes features the system has today.
