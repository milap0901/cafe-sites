# CafeSites

CafeSites is a Next.js App Router website for a café web design studio. The portfolio uses original illustrations and labels concept work explicitly.

## Local development

Use Node 24 and npm. Run `npm ci`, then `npm run dev`. The default local address is http://localhost:3000. Before publishing, run `npm run lint` for TypeScript checks, `npm run build` and `npm start` to serve the production build. No database or API keys are needed.

## Configuration

Copy `.env.example` to `.env.local` for local overrides. Set the same variables in your hosting dashboard and rebuild after editing. All four settings are public.

| Setting | Behaviour |
| --- | --- |
| NEXT_PUBLIC_SITE_URL | Use the full HTTPS origin for the primary domain. If omitted, Vercel’s project production domain is used when available. The local fallback is http://localhost:3000. |
| NEXT_PUBLIC_CONTACT_EMAIL | Email link in the footer and on the contact page. |
| NEXT_PUBLIC_WHATSAPP_NUMBER | WhatsApp destination with country code, digits only. |
| NEXT_PUBLIC_ENABLE_3D | Set to false to display the still cup instead of loading Three.js. |

| File | What to edit |
| --- | --- |
| data/site.ts | Navigation, metadata, contact defaults, cup colour, motion speed and rendering resolution limit. |
| data/content.ts | Homepage pitch and audience ribbon, page introductions, packages, service list, FAQ, process, studio principles and enquiry choices. |
| data/projects.ts | Project names, slugs, concept status, preview text, brief and solution. Add an entry to create its detail page and sitemap entry. Use unique lowercase URL-safe slugs and keep at least one project. Set image to a path under public such as /images/coffee.webp and provide imageAlt to replace an illustrated preview. |
| app/globals.css | Theme colours, fonts, responsive breakpoints, transitions and motion preferences. |
| components/coffee.ts | Three.js geometry, lighting, printed graphics, gestures and animation. |
| public/mug.svg, app/icon.svg | Logo and favicon. Update both for a rebrand. |
| public/cup.webp | Pre-rendered cup for loading and devices without WebGL 2. Refresh the still after changing the 3D artwork. |
| app/opengraph-image.tsx | Shared social preview. |

## Page behaviour

- Home and About load the interactive cup on capable devices. Drag horizontally or focus the canvas and use the arrow keys. Idle movement pauses offscreen or when the document is hidden. Reduced motion disables automatic movement.
- Work links to /work/[slug]. Each detail page explains the design, links to the next project and offers a contact link.
- Services and Home use the same package list. A quote link opens /contact?package=Signature or the matching configured package. Unknown values fall back to Help me choose.
- Contact opens a WhatsApp draft for the visitor to review and send. The website does not send, store or track enquiries. The draft also has a mailto fallback. Check both destinations in preview before launch.
- Verify /sitemap.xml, /robots.txt and the canonical URLs against the production domain after deploying.
