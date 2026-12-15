# Portfolio redesign

## Brief and reference

Ujjwal Gupta’s portfolio presents his current AI Engineer internship alongside his full-stack projects and DevOps skills. The desktop column caps at 960 px and the landscape uses a 4:1 aspect ratio. The profile begins below the animated landscape, with the name, role, and location grouped together. The gutters use faint white dots in dark mode and faint black dots in light mode. Home and Projects share a fixed right-side dock that moves to the bottom on narrower screens. On Home, the highlight follows the section in view as the page scrolls. The Projects route retains the full project list.

The [Narsi portfolio](https://www.narsi.xyz/) and supplied screenshot informed the banner placement, subdued colors, and compact profile hierarchy. The existing portrait, original Himalayan scene, page layout, and typography give Ujjwal’s portfolio its own identity.

## Implementation decisions

- Ujjwal confirmed December 2026 as the internship start date and described Python full-stack work on HRMS applications with facial recognition.
- The résumé supplied the email address and supporting skills. Ujjwal supplied the GitHub, LinkedIn, and X links and asked to include the original PDF in the profile links row.
- The landscape uses separate night and daylight JPEGs, a live 24-hour clock in India Standard Time, and CSS animation for the camera and left-to-right snowfall. The supplied video informed the snow’s soft, tumbling foreground flakes and slower distant layer. Scene motion stops when the visitor requests reduced motion.
- The experience card opens by default. Its header shows the company, role, dates, and location. Ujjwal’s HRMS responsibilities and relevant skills appear below it and collapse with the header toggle.
- The theme switch sits below the five-link navigation dock on desktop and alongside it on mobile. The preference persists across local visits. All project cards show their titles on the portfolio’s landscape art, with status labels beneath. The Projects page includes a back link above the heading. The home page closes with an original quote and a centered contact footer.

## Preview and review

Run `npm run dev` to review the current design in the browser. The reviewed revision is the working-tree redesign. Ujjwal confirmed the experience details, and the visual revision is ready for his review.

The review includes a desktop baseline and captures of both themes on desktop and mobile, the expanded experience, the Projects route, and the closing footer.

| ID | Review coverage |
| --- | --- |
| HOME-01 | Portrait, profile copy, email, GitHub, LinkedIn, X, and the supplied résumé PDF |
| MOTION-01 | Live clock, left-to-right snowfall, and reduced motion |
| EXP-01 | Expandable experience entry with the confirmed date and HRMS work |
| STACK-01 | AI and machine learning, AI-assisted development, full-stack, and DevOps skills |
| NAV-01 | Fixed dock, scroll-driven active state, Home, both section links, the complete Projects route, and Ujjwal’s GitHub profile |
| RESP-01 | Desktop and narrow mobile layouts |
| THEME-01 | Keyboard theme switch, daylight and night artwork, and saved preference |
| FOOTER-01 | Closing quote, GitHub, and email links |

## Landscape asset

Built-in ImageGen was used. The site stores the optimized images at `public/img/himalayan-night.jpg` and `public/img/himalayan-day.jpg`.

> Generate an original panoramic website hero landscape, ideally 3:1 wide. Photorealistic cinematic night photography of the Indian Himalayas, from an elevated viewpoint over a winding river through a pine valley in Himachal Pradesh. Jagged snowbound Himalayan peaks across the horizon in the middle distance, tall silhouettes of clustered pines in the near corners and banks, slim white crescent at the upper RIGHT with tiny stars, mist and atmospheric depth in the valley, a few subtle warm village lights very far away at river level. River and sky in muted deep petroleum teal, icy moonlit silver and near-black. Layers and depth, crisp mountain detail, restrained natural dark exposure, epic but quiet. The right two thirds of the landscape should still be readable when cropped tighter around center on mobile. Important subject matter between 27 and 72 percent vertical frame so a wide center crop works, no human, no horse, no typography, no watermark, no interface, no frame, no large sun, no recognizable existing artwork. The view should look designed as a bespoke widescreen banner for a dark charcoal and cool mint website.

> Edit the provided night panorama into a matching clear DAYLIGHT version for the light theme of the same portfolio. Keep identical extremely wide 3:1 composition and viewpoint, the same broad jagged Himalayan peaks with near pines framing both sides, same conifer silhouettes and path of the glacial river, same layers of valley and village placement. Change only the time of day, ambience, colors, and lighting. Early morning clear sky, soft lightweight white clouds, pale desaturated cool blue daylight, sunlight in warm subtle cream on fresh snow peaks, soft atmospheric haze in the cliffs and pale blue river glints, pine forests in subdued soft greens with legible depth. Remove the moon, stars and strong artificial lights. Natural photographic style, premium crisp terrain with airy bright highlights and softly colored shadows, still readable when cropped tightly on mobile around the far right two-thirds, no typography, no snowflakes in foreground (added separately by browser), no human, no horse, no interface. Output a 3:1 panoramic image as close to the reference composition and framing as possible.
