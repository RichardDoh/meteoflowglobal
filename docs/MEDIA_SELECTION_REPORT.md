# Event media: selection, placement and brand review

## Supplied material
`News_Items.zip`: **38 photographs** (29 iPhone HEIC, 9 WhatsApp JPEG) and **3 WhatsApp videos**. On 11 December 2026 an excerpt of a **Tina News GH TikTok video** was added at MeteoFlow's request.

Photos were sorted by capture metadata (EXIF dates; no GPS was present):
- 1 November: informal.
- 4 November: Digital Tech Summit arrival.
- 5 November: NGDA awards.
- 6 November: rooftop certificates.
- Received 23–29 November: summit and AGM shots.

## Selection: 8 photographs and 3 videos (from 42 items)
| Asset | Engagement | Why it was chosen |
|---|---|---|
| Team at the NGDA showcase with the Challenge Winner certificate and five national flags | NGDA | Strongest single proof image: award, team and international context in one frame |
| Challenge Winner certificate (close-up) | NGDA | Primary documentary evidence: challenge title, GMet as provider, DTU signatories |
| "National Winner" on stage with Ghana's flag | NGDA | The second award, at the moment it was presented |
| "Team Ghana" on stage | NGDA | National delegation and celebration; human energy |
| Three team members in MeteoFlow shirts at the Digital Tech Summit entrance | DTS | Brand and venue in one frame (best-lit of 12 similar shots) |
| All-participants group under the Digital Tech Summit backdrop | DTS | Scale of the international innovation community |
| Team member engaging a visitor at the summit | DTS | Active engagement, not only posing |
| **Video:** Minister Sam George meets the team (Tina News GH excerpt, 0:16, 720p) | AGM | Highest-level institutional moment; independent media footage |
| **Video:** presentation to the Ambassador of Denmark (0:11) | AGM | Stakeholder engagement in action |
| **Video:** group photograph and greetings (0:15) | AGM | Formal moment with guests |
| Team member at the AGM stage with its theme visible | AGM | Establishes the event and its theme |

**Excluded:**
- 11 near-duplicate outdoor poses (IMG_7920, 7923–7925, 7933–7945, 7959–7965).
- The informal 1 November photo (IMG_7131).
- 6 rooftop shots (IMG_8263–8297): identities and certificate holders are unclear.
- 3 WhatsApp images: 12.57.07 (7)/(8) are repetitive group shots; 12.58.31 (2) shows people who cannot be identified.
- WhatsApp image 13.14.08 (1) and the 4-second video: low informational value.
- The prototype-dashboard part of the TikTok video (1:20–1:24).

## Processing
- HEIC files were decoded and orientation-corrected. **All EXIF/GPS/device metadata was stripped.** JPEG masters (≤2400 px) are served by Next.js as responsive AVIF/WebP at the size each layout needs.
- **Videos:** H.264, `+faststart`, **audio removed**. The ambient sound could not be captioned (WCAG 1.2.2), and removing it guarantees nothing ever plays with sound. All videos use `controls`, `preload="none"`, `muted` and `playsInline`, with no autoplay, and each has a poster frame.
- **TikTok excerpt:** downloaded at TikTok's highest available resolution (720p). Searches found no higher-quality copy elsewhere. Only 1:57.5–2:13.3 (the meeting with the Minister) was kept. The Tina News GH watermark remains, and the clip is credited and linked to the original wherever it appears.
- A landscape feature image for the AGM story was composed from three authentic portrait frames (no alteration of content).
- No cropping cuts through people: crops use a per-image focus point; the gallery and lightbox show full aspect ratios.

## Placement (storytelling, not a single gallery)
| Page | Placement | Message |
|---|---|---|
| Home | Awards showcase: the NGDA showcase photo with the certificate inset | International recognition (evidence first) |
| Home | **New "From Copenhagen to Accra" journey** (3 chapters: DTS, NGDA, AGM) | Progression from recognition to engagement |
| Home | Latest News leads with the Accra story; Copenhagen as a compact link (no repeated photo) | Momentum |
| About | Recognition section: Team Ghana on stage | Recognition with people |
| About | **New "Institutional engagement · Accra" section**: Minister clip, Ambassador clip, AGM stage photo | Local relevance |
| News & Media | **Media gallery**: event filters, masonry, accessible lightbox | Curated record |
| News article (Copenhagen) | Authentic photo replaces the graphic cover; "In pictures" gallery | Evidence |
| News article (Accra, **new**) | Triptych cover, gallery, sources (Tina News GH, MyJoyOnline) | Institutional engagement |

## Independent brand review (two rounds)
**Round 1 findings, now fixed:**
- The same photo appeared twice on Home. The awards section keeps it; Latest News now leads with Accra.
- Recent News had one card in a three-column row. It now uses the featured layout when there is a single story.
- The gallery grid had holes. It now uses gap-free masonry at natural aspect ratios.
- Axe flagged a WCAG 2.5.3 label-in-name issue on gallery tiles. Accessible names now come from the visible text.
- Third-party footage lacked a visible credit where its caption was hidden. A credit link now always shows.

**Round 2 findings, now fixed:**
- The Minister clip's poster was an awkward face crop. It was replaced with the handshake frame.
- Small galleries looked unbalanced. Galleries of four or fewer items now use two columns.

**Assessment by audience after round 2:**
- **Investors / grant committees:** recognition is now evidenced by authentic photos and the certificate, not graphics. Momentum is shown by a dated sequence through to the Minister and the Ambassador. Credible.
- **Government / development organisations:** institutional engagement is explicit and carefully worded ("meetings and conversations — not a partnership or endorsement"). Credible.
- **Research / academic:** the challenge, the DTU signatories and the KNUST origin are visible. Credible.
- **Strategic partners / clients:** the team is visibly real and branded. Product capability is described, not shown, by design (prototype exclusion).
- **Residual weaknesses:**
  - Phone-quality imagery: WhatsApp images are 810–1280 px and soft. They are used at modest sizes.
  - No professional portraits of the team exist.
  - The Tina News GH footage needs written permission before launch (see the verification report).
