# Wedding Invitation 3: Coastal Editorial

A wedding invitation website for a Goan Catholic wedding, built for a couple who live abroad and guests flying in from several countries. This is a sample invitation with a fictional couple, Joel and Sara.

**What a guest sees**
- **The envelope.** A cotton paper envelope closed with a real wax seal, on a field of Goan azulejo tiles. The guest taps, the seal cracks, the flap lifts and the letter rises to become the page.
- **Their own name.** `?to=Sharma%20Family` prints "Dear Sharma Family" on the envelope and in the hero. The WhatsApp link preview shows it too, via `/api/og`.
- **Their own time zone.** Every ceremony time is shown in India time and in the guest's local time, worked out in their browser.
- **The journey home.** A pinned scroll scene: a plane crosses from Toronto to Goa with both clocks running, then the sky opens onto the church and 1 Corinthians 13 (World English Bible, public domain).
- **The details.** Events as azulejo tiles that turn over as you scroll, Add to calendar, directions, flights, e-Visa, hotels, weather and RSVP.

**Design rules**
- Palette: porcelain white and navy ink with one azulejo cobalt accent. No glows, no gradient text.
- No dashes in any copy.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Where things are

| Path | What |
|---|---|
| `src/content/wedding.ts` | All names, dates, events and copy |
| `src/theme/` | This design's intro (envelope and seal), hero, journey scene, event tiles and ornaments |
| `src/engine/` | Shared invite engine (sections, dates, language, music, RSVP) |
| `src/app/api/` | `og` link preview, `ics` calendar files, `rsvp` replies (sample mode: not stored) |
| `public/photos/` | Optimised photographs (see CREDITS.md) |

To turn this into a client's invite, edit `src/content/wedding.ts` and the two cities in `src/theme/SignatureScene.tsx`.
