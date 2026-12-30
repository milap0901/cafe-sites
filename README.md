# CafeSites

CafeSites is a Next.js App Router website for a café web design studio. The portfolio uses generated concept imagery and original illustrations and labels concept work explicitly.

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
| data/content.ts | Homepage text, page introductions, packages, service list, FAQ, process and enquiry choices. |
| data/projects.ts | Project names, slugs, concept status, preview text, brief and solution. Add an entry to create its detail page and sitemap entry. Use unique lowercase URL-safe slugs and keep at least one project. Set image to a path under public such as /images/coffee.webp and provide imageAlt to replace the project card preview. |
| data/studio.ts | Palettes, preview menus, sample checkout options and prices, planner features and their package levels. Keep sizes and corresponding prices in the same order. A reservation has an empty price list. |
| public/photos/, app/studio.css | Optimised concept photos and the layout, transitions and container queries for the editor and interactive previews. |
| app/globals.css | Theme colours, fonts, responsive breakpoints, transitions and motion preferences. |
| components/coffee.ts | Three.js geometry, lighting, printed graphics, gestures and animation. |
| public/mug.svg, app/icon.svg | Logo and favicon. Update both for a rebrand. |
| public/cup.webp | Pre-rendered cup for loading and devices without WebGL 2. Refresh the still after changing the 3D artwork. |
| app/opengraph-image.tsx | Shared social preview. |

## Page behaviour

- Home and About load the interactive cup on capable devices. Drag horizontally or focus the canvas and use the arrow keys. Idle movement pauses offscreen or when the document is hidden. Reduced motion disables automatic movement.
- Websites links to /work/[slug]. Each detail page explains the design, links to the next project and offers a contact link.
- Services contains the package comparison. A quote link opens /contact?package=Signature or the matching configured package. Unknown values fall back to Help me choose.
- Contact requires only the café name and opens a WhatsApp draft for the visitor to review and send. The website does not send, store or track enquiries. The draft also has a mailto fallback. Check both destinations in preview before launch.
- Verify /sitemap.xml, /robots.txt and the canonical URLs against the production domain after deploying.

## Personalised previews and planner

On Websites, open **Try your café name and colours** and set a name, style and colour. The three concept sites have a bean shop, a table reservation and a cake pickup flow. All three are simulations. **Use this style** in a full-screen work example carries the palette and layout back to the editor while retaining any name already entered. Each variant uses the first matching entry in `data/projects.ts` as its default. Keep a project for each of the three variants.

On Services, expand **Help me choose a package** for a recommendation. The optional budget fields have a separate toggle. Existing bookmarks to /#studio and /#plan lead to /work#studio and /services#plan. Its levels refer to the order of the three packages in `data/content.ts`. Adding kitchen and billing also selects QR ordering. The optional budget calculation deducts twelve months of running costs from the first-year budget. These are visitor inputs. The studio confirms its prices in a written quote.

**Review my request** copies the selections into editable fields. The site keeps the plan and identity in memory during client navigation. Reloading clears them. A personalised QR link includes only the preview name, style and colour in its URL fragment. It excludes budget details and basket contents.

## Interactive demo

The homepage and /demo share the same browser-only example. Edit the sample products, prices in rupees, step descriptions and ten-table floor in `data/demo.ts`. Artwork lives in `components/Dish.tsx`. The fourth table is the example order. Use **See a sample order** to open the walkthrough, or choose **View order** after adding an item. **Watch the steps** demonstrates all five stages with the current basket.

The QR code links to /demo on the current origin. On a phone, use a publicly reachable deployment or a reachable local network URL. Devices have independent state. No orders, notifications, financial transactions or sales records leave the browser. The enquiry links preselect a service in the contact form. The guest must still review and send the message.

For a manual check, compare Paper menu and Menu, switch categories, adjust the basket and send it to the kitchen. Tick all lines to enable the waiter alert. Serve, split the bill and check the owner view matches the order total. Test Start over, Watch the steps and Pause tour with reduced motion as well.

### Showing the custom menus to customers

Choose **Try a menu** on Home or open **Menu demos**. Both feature cards animate as they enter the viewport.

- **Pop-up menu** at `/demo/storybook` turns between three courses. Tap the dish to lift a pizza slice, separate the burger or add sprinkles.
- **Sundae shop** at `/demo/sundae` stacks scoops, wafers, sprinkles and a cherry. Try all three flavours at any point in the build.

Both examples follow scroll position in both directions. Test the arrows with reduced motion enabled, rotate a phone halfway through, and check **Get this design** opens the right enquiry. Each sample bag is local to its page. Change the names, prices, descriptions and scoop indices in `data/stories.ts`. Keep the three courses in the order used by `components/stories/Book.tsx`.

For the custom builders, tap Pizza or Ice cream to start. Each builder has **Copy link** for a personalised demo with the current name, style and colour. A shared link starts a new basket on the recipient's device. It contains no order, contact or budget information.

| Path | Try it |
| --- | --- |
| `/demo?menu=pizza` | Open the box, pick a size and tap or drag toppings onto the base. Tap a selected topping to remove it. Choose **Bake pizza**, then **Add to order** to close the box. |
| `/demo?menu=gelato` | A cup is included. Select **Cup or cone** to change it. Swipe the wheel or use the category tabs. Tap a flavour to add a scoop, up to three. Remove individual scoops using their chips. Add sauce, sprinkles, a wafer, cream or a cherry. |

**Surprise me** generates a combination. **Reset** clears the builder. Use **Make another** for a separate item or **View order** to edit quantities and recipes. The first custom item replaces the untouched sample coffee and cookie. Manual basket changes are retained. Edits affect all copies of the selected recipe. Send an order to the kitchen to see the ingredients and confirm that the receipt and owner totals match.

Change the fictional prices and names in `data/custom.ts`. The two 3 × 3 transparent WebP sheets in `public/photos` use zero-based row-major indices. `ingredients.webp` contains raw and baked bases followed by the seven toppings in data order. `scoops.webp` contains six flavours, a cup, a cone and a cherry. Keep indices in sync with `components/FoodArt.tsx` when replacing the art. The kitchen and order screens reuse the same compositor. Motion respects the browser's reduced-motion preference.

### Animated restaurant website

Open **Try a menu → Animated menu** or **Websites → Animated menu** to show the Cinder sample at `/demo/cinder`. Scroll or choose Burgers, Pizza or Steaks. Scroll down to assemble each dish, pause anywhere and scroll back up to separate its ingredients. The gold line tracks your progress. Use the category links to jump to the start of a dish. The still version follows the device’s reduced motion setting. A name entered in the website editor carries through to the masthead.

Use `data/cinder.ts` for dish names, prices in rupees, descriptions and steak options. The independent sample bag keeps quantities and steak preferences in memory. Placing a demo order clears it without sending an order or taking payment. **Get this design** opens a draft enquiry for the animated menu.

The separate food layers in `public/photos/stack.webp`, `napoli.webp` and `grill.webp` are arranged by `components/cinder/Plating.tsx`. The burger sheet has two columns and three rows. The pizza and steak sheets each have two columns and two rows. Layer coordinates are percentages. Start and end fractions from 0 to 1 control the movement of each ingredient. The flame and smoke in `components/cinder/heat.ts` use the same scroll position.
