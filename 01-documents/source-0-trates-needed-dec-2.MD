# Concrete Kingz S01 Genesis Set | Premium 3D graphics & trait prompt book

**Working file:** `0-trates-needed-dec-2.MD`  
**Project root:** `C:\CrownCapz NFT- Street Art Battlegroundz - GAME\NFT Project- Concrete Kingz - s01 - Genesis Set`  
**Scope:** Prompts, filenames and handoff specs only. Nothing in this list has been generated, approved for minting, or published as part of this handoff.

## 1. Start here

1. Open `Toxic Lime Spray-Can King Turnaround.png` and `King Aerosol T-Pose Turnaround.png` for the 3D material and profile reference. Use `Genesis-Production-v01/King-Aerosol-Genesis-Front-Proof.png` and `Genesis-Production-v01/02-Traits-and-Rarity/King-Aerosol-Genesis-Box-Concept.png` for the fitted look and packaging direction. Use the earlier modular kit only as a guide to stacking; **do not copy its flat vector artwork**.
2. Make **King Aerosol front → empty box → his ten trait slots → boxed proof**. Run the swap checks before you render the rest. The seven names below are a working roster tied to references, not a public lineup announcement.
3. Render one piece at a time. Paste the reusable master block below, then the prompt beneath the exact filename. Attach the same master front and anchor overlay to every trait job. If your tool invents pose, scale or camera changes, treat its result as a sketch and align or rebuild it in a layered editor/3D scene before exporting. Do not rely on separate text-to-image generations to align on their own.
4. Build the 40 regular variants, then the seven distinct signature recipes. For final mint art, composite validated layers; don’t ask an image generator to redraw the assembled result.

### Paste this master block before each prompt

> Render premium 3D designer-vinyl collectible artwork for Concrete Kingz S01 Genesis, with the depth of a studio product photograph. Match the supplied Genesis character, not a generic human in graffiti clothes. Use aerosol bodies, nozzles, metal rims, spray-can paint, molded toy hands, stitched streetwear and chunky skate shoes where consistent with the chosen reference. Keep distinctive source silhouettes intact, especially Stencil Sage’s rectangular head and Cap Crusher’s stepped cap. Use bevels and real thickness, brushed/anodized alloy, painted enamel, glossy cured drips, stitched textile, rubber and controlled reflections. Make graffiti intentional: clean pressure marks, layered tags, stickers or stencils tied to the character. Common still looks premium; higher tiers gain distinctive craftsmanship and materials, not clutter. No flat vector art, cel shading, toy-in-human-cosplay, copied brand logos, random text, fuzzy edges, neon haze or stray particles outside the silhouette. For mint layers, use the locked front camera, unchanged pose/light direction, same canvas and anchor overlay; isolate only the named parts, on true alpha. No checkerboard baked into pixels, ground, dropped shadow or automatic crop. For explicitly named marketing/hero shots only, obey the specified camera and backdrop instead.

### Quality / export spec

| File use | Required export |
|---|---|
| Layer masters and box proof | **2048 × 2048** lossless PNG, straight RGBA alpha, sRGB; 4096 × 4096 editable master preferred when supported. Keep exact canvas placement; never trim one piece to its bounds. Empty transparent pixels must be real alpha. |
| Front, left, right, back and silhouette | 2048 × 2048 PNG, true alpha; neutral pose, same ortho scale and baseline, full cap/feet. Silhouette is a non-mint QA derivative. |
| 3Q hero and boxed hero | 2048 × 2048 PNG; isolated figure on alpha, packaged product photo may use a clean backdrop. Keep separate from mint inputs. |
| Editable source | Keep the scene or layered file (`.blend`, `.psd`, or `.kra`) and masks. A convincing 3D-looking PNG is fine for display; an aligned scene or layered master is the source of truth for swappable art. |
| Collection graphics | See exact dimensions next to each requested image; PNG sRGB, no super-resolution-only claim. Keep editable text overlays. |

### Fit and layer order

- **One working fit family to start:** lock the aerosol front master, pose and neutral studio light first. On the 2048 canvas keep the figure centered **within the main tray cavity**, not the whole box; use the right bay for accessories. Fix shoe baseline, head/cap seat, eye line, shoulders, waist, ankles, wrists and bay to guide coordinates measured from that approved master. Give cap and soles room inside the window. Record coordinates once in `fit-anchors.json` rather than inventing new ones per image.
- **Suggested back-to-front render order:** box back/tray → rear hats or glasses when needed → legs/feet → arms/body → head/hands → front glasses and hats → accessory in the right bay → front frame/window. Tweak only via documented masks/occlusion passes. Render layer pairs together with slight seam overlap where needed. Glass overlays must not wash out the character or bake the character into the frame.
- **Ten metadata slots:** Head, Body, Legs, Feet, Background Packaging, Accessory, Glasses, Hats, Hands, Arms. Box rear tray and front window are two files, **one** trait. Optional rear wearables are companion passes, not new traits. A no-glasses/accessory state should be an explicit approved transparent option, not a missing file.
- Standard defaults use the tray, not a held object, so hands don’t need a new grip for each variant. Preserve Stencil Sage’s rectangular silhouette as a separate fit family if it breaks the shared anchors. Do not squeeze incompatible art to force a fit; label incompatible pairings and exclude them from the random build.

## 2. Directory layout and filename rules

Keep all original reference PNGs/JPGs where they already are. The following is a **proposed output tree**, not a move/rename instruction. Every path below is relative to the project root unless it starts below a section-specific folder.

```text
NFT Project- Concrete Kingz - s01 - Genesis Set/
  0-trates-needed-dec-2.MD
  [existing reference PNGs/JPGs stay at root]
  Genesis-Production-v01/
    [existing proofs and 02-Traits-and-Rarity stay untouched]
    03-Premium-3D/
      00-guides/                 anchor overlays and machine-readable fit notes
      01-characters/
        g01-king-aerosol/        views, signature layers, boxed proof and hero
        g02-cap-crusher/
        g03-paint-phantom/
        g04-drip-dame/
        g05-stencil-sage/
        g06-tape-titan/
        g07-scrape-kane/
      02-traits/regular/
        head/  body/  legs/  feet/  background-packaging/
        accessory/  glasses/  hats/  hands/  arms/
      03-assembly-proofs/        base and mixed-rarity integration checks
      04-collection-graphics/    roster, rarity board, roadmap, reveal art
      05-sources/               scene/layer sources; mirror asset filename stems
      06-manifests/             fit-anchors.json, trait-manifest.csv, genesis-recipes.json, qa-log.csv
      07-approved-exports/      only approved mint composites + matching metadata
```

Paths in sections 3–6 are relative to `Genesis-Production-v01/03-Premium-3D/`. Use lowercase and hyphens for asset filenames. Revision variants go in the working source folder with `-v02`, `-v03`; use the exact filename specified here for approved handoff. For rear wearables that must sit behind the head, append `-rear` before `.png` and list that pass in the manifest. Don’t create an extra slot for it.

## 3. Guides and first integration proofs

### `00-guides/ck-s01-aerosol-anchor-overlay.png` · 2048 × 2048 RGBA
**Prompt:** Trace guides from the accepted King Aerosol front, not an invented figure. Mark fit-family boundary, cap seat, eye line, neck seam, shoulder centers, wrists, hip line, ankles, shoe sole baseline, window/cavity and right accessory bay. Put guides on a standalone transparent overlay. Never include overlay pixels in mint art.

### `00-guides/ck-s01-stencil-anchor-overlay.png` · 2048 × 2048 RGBA
**Prompt:** Make a companion guide for Stencil Sage from the rectangular-head reference. Lock frame outline, rectangular socket, purple-eyewear position, body/wrist/ankle anchors and packaging clearance. Preserve the same collection baseline and canvas without turning the head cylindrical.

### `03-assembly-proofs/ck-s01-all-common-fit-proof.png` · 2048 × 2048 RGBA
**Prompt:** Composite exactly one Common item per slot and both matching box passes from the accepted isolated exports. Verify all seams at 100% zoom, nozzle and sole safe margins, tray fit and clear face. No guide lines in the exported composite.

### `03-assembly-proofs/ck-s01-mixed-rarity-fit-proof.png` · 2048 × 2048 RGBA
**Prompt:** Composite Rare head, Common body, Rare legs and hands, Legendary feet and hats, Ultra Rare packaging and accessory, Rare glasses and Ultra Rare arms. Keep the fit family fixed. Check face readability, wrist/cuff blends, color clashes, sole baseline, and free space around cap and tray.

### `03-assembly-proofs/ck-s01-empty-retail-box-proof.png` · 2048 × 2048 RGBA
**Prompt:** Combine only the standard empty carton back and window/frame passes. Show clearly where the figure fits and where the smaller accessory snaps into its molded bay. Use realistic soft-touch board and clear plastic, with muted reflection zones. No figure, prop or room backdrop. This is the empty packaging fit proof, not a new trait.

## 4. Regular traits | 40 variants, 44 primary PNGs

Make **one of each slot at each regular rarity**. Packaging’s four variants each have back and front passes. Regular weight targets below are in §7; these names are visual starter designs and can be revised without changing anchors.


### 1. Head

- `02-traits/regular/head/ck-s01-head-common-lime-can.png`
  **Prompt:** Acid-lime sprayed aluminum with a crisp brushed neck lip, molded off-white eyes, a sharp brow and very restrained carbon speckle in the paint. Isolate face shell, eyes and neck rim only, no crown or cap; keep existing eye line, hat seat and collar overlap.

- `02-traits/regular/head/ck-s01-head-rare-cyan-edge.png`
  **Prompt:** Deep teal enamel with a two-tone cyan airbrushed edge and a satin nickel rim; narrowed expressive eyes remain crisp. Isolate face shell, eyes and neck rim only, no crown or cap; keep existing eye line, hat seat and collar overlap.

- `02-traits/regular/head/ck-s01-head-ultra-rare-magenta-tag.png`
  **Prompt:** Candy-magenta lacquer over black primer, layered tone-on-tone handstyle tag and a few glossy raised paint drops contained within the shell. Isolate face shell, eyes and neck rim only, no crown or cap; keep existing eye line, hat seat and collar overlap.

- `02-traits/regular/head/ck-s01-head-legendary-gold-pressure.png`
  **Prompt:** Black cherry enamel, stepped anodized-gold collar, tiny stamped pressure graphics and directional brushed-metal detail; keep the eyes away from reflections. Isolate face shell, eyes and neck rim only, no crown or cap; keep existing eye line, hat seat and collar overlap.

### 2. Body

- `02-traits/regular/body/ck-s01-body-common-lime-varsity.png`
  **Prompt:** Tall lime powder-coated can with rolled silver base, cropped black varsity jacket body, cream ribbed hem and tight stitches. Isolate can cylinder and jacket torso only; no sleeves, arms, hands, head or legs; expose the aerosol cylinder and keep the shoulder and hip seams.

- `02-traits/regular/body/ck-s01-body-rare-cyan-patch.png`
  **Prompt:** Brushed aqua can coated in translucent candy paint, cropped ripstop vest body with two embroidered blank tag patches. Isolate can cylinder and jacket torso only; no sleeves, arms, hands, head or legs; expose the aerosol cylinder and keep the shoulder and hip seams.

- `02-traits/regular/body/ck-s01-body-ultra-rare-magenta-wildstyle.png`
  **Prompt:** Glossy fuchsia aluminum and premium pebbled jacket panels; add a layered wildstyle appliqué, clean piping and a few cured drips. Isolate can cylinder and jacket torso only; no sleeves, arms, hands, head or legs; expose the aerosol cylinder and keep the shoulder and hip seams.

- `02-traits/regular/body/ck-s01-body-legendary-crown-stitch.png`
  **Prompt:** Rich black enamel with a gold-cast lower rim, heavy sateen bomber torso, recessed gilt rivets and tightly woven crown embroidery. Isolate can cylinder and jacket torso only; no sleeves, arms, hands, head or legs; expose the aerosol cylinder and keep the shoulder and hip seams.

### 3. Legs

- `02-traits/regular/legs/ck-s01-legs-common-workwear.png`
  **Prompt:** Coal-black heavy canvas workwear with believable knee folds, double-needle seams and a plain relaxed cuff. Isolate both legs in one layer, no shoes; keep fixed hip and ankle centers, cuff overlap and stance.

- `02-traits/regular/legs/ck-s01-legs-rare-pocket-trim.png`
  **Prompt:** Graphite nylon work pants with a teal welt pocket, fine woven texture and controlled stitched knees. Isolate both legs in one layer, no shoes; keep fixed hip and ankle centers, cuff overlap and stance.

- `02-traits/regular/legs/ck-s01-legs-ultra-rare-neon-cuffs.png`
  **Prompt:** Black denim with small hand-sprayed fuchsia stencils and neon woven cuff binding; keep clean denim volume. Isolate both legs in one layer, no shoes; keep fixed hip and ankle centers, cuff overlap and stance.

- `02-traits/regular/legs/ck-s01-legs-legendary-brass-panels.png`
  **Prompt:** Two-panel premium waxed twill with thin brass hardware, gold topstitching, and graphite fabric panels with contrasting sheen. Isolate both legs in one layer, no shoes; keep fixed hip and ankle centers, cuff overlap and stance.

### 4. Feet

- `02-traits/regular/feet/ck-s01-feet-common-paint-sole.png`
  **Prompt:** Off-white skate sneakers in molded rubber with pebbled uppers, charcoal laces and acid-lime tread. Isolate render both shoes only in one layer; preserve ankle join, level soles, spacing and footprint; no floor or cast shadow.

- `02-traits/regular/feet/ck-s01-feet-rare-cyan-stripes.png`
  **Prompt:** Blue-black suede sneakers with cyan stitched stripes, translucent turquoise heel inserts and molded lug soles. Isolate render both shoes only in one layer; preserve ankle join, level soles, spacing and footprint; no floor or cast shadow.

- `02-traits/regular/feet/ck-s01-feet-ultra-rare-pink-gel.png`
  **Prompt:** Black and cream panel shoes with translucent pink gel midsoles, crisp reflective laces and molded paint-drop lace charms. Isolate render both shoes only in one layer; preserve ankle join, level soles, spacing and footprint; no floor or cast shadow.

- `02-traits/regular/feet/ck-s01-feet-legendary-royal-gilt.png`
  **Prompt:** Heavy collectible skate shoes with gilded TPU heel cage, dark suede, cream overlays and gold-fleck translucent sole; reflections stay inside the shoes. Isolate render both shoes only in one layer; preserve ankle join, level soles, spacing and footprint; no floor or cast shadow.

### 5. Background Packaging

- `02-traits/regular/background-packaging/ck-s01-background-packaging-common-street-window-back.png`
  **Prompt:** Matte charcoal cardstock, lime edge print, embossed single-color graffiti mark, molded charcoal tray and unobstructed display window. Isolate empty window carton on the mint canvas; export rear card/tray and front frame as aligned passes; keep figure cavity and right-side accessory bay fixed. Render just the back card, rear tray and molded cavity below the figure; no front window, props or character.
- `02-traits/regular/background-packaging/ck-s01-background-packaging-common-street-window-front.png`
  **Prompt:** Matte charcoal cardstock, lime edge print, embossed single-color graffiti mark, molded charcoal tray and unobstructed display window. Isolate empty window carton on the mint canvas; export rear card/tray and front frame as aligned passes; keep figure cavity and right-side accessory bay fixed. Render only aligned front frame and restrained clear-window highlights; keep enough aperture transparency for the face, shoes, nameplate and bay.

- `02-traits/regular/background-packaging/ck-s01-background-packaging-rare-cyan-shop-box-back.png`
  **Prompt:** Brushed cyan foil edging, deep navy soft-touch card, metallic die-cut hanger and a ribbed molded accessory bay. Isolate empty window carton on the mint canvas; export rear card/tray and front frame as aligned passes; keep figure cavity and right-side accessory bay fixed. Render just the back card, rear tray and molded cavity below the figure; no front window, props or character.
- `02-traits/regular/background-packaging/ck-s01-background-packaging-rare-cyan-shop-box-front.png`
  **Prompt:** Brushed cyan foil edging, deep navy soft-touch card, metallic die-cut hanger and a ribbed molded accessory bay. Isolate empty window carton on the mint canvas; export rear card/tray and front frame as aligned passes; keep figure cavity and right-side accessory bay fixed. Render only aligned front frame and restrained clear-window highlights; keep enough aperture transparency for the face, shoes, nameplate and bay.

- `02-traits/regular/background-packaging/ck-s01-background-packaging-ultra-rare-neon-tray-back.png`
  **Prompt:** Charcoal carton with hot-pink layered graffiti screen print, spot-gloss drips and reusable molded tray with subtle saturated edge tint. Isolate empty window carton on the mint canvas; export rear card/tray and front frame as aligned passes; keep figure cavity and right-side accessory bay fixed. Render just the back card, rear tray and molded cavity below the figure; no front window, props or character.
- `02-traits/regular/background-packaging/ck-s01-background-packaging-ultra-rare-neon-tray-front.png`
  **Prompt:** Charcoal carton with hot-pink layered graffiti screen print, spot-gloss drips and reusable molded tray with subtle saturated edge tint. Isolate empty window carton on the mint canvas; export rear card/tray and front frame as aligned passes; keep figure cavity and right-side accessory bay fixed. Render only aligned front frame and restrained clear-window highlights; keep enough aperture transparency for the face, shoes, nameplate and bay.

- `02-traits/regular/background-packaging/ck-s01-background-packaging-legendary-foil-window-back.png`
  **Prompt:** Charcoal heavyweight board, embossed antique-gold crown foil and coated black window frame; add a gold serial-panel blank for manually set design text. Isolate empty window carton on the mint canvas; export rear card/tray and front frame as aligned passes; keep figure cavity and right-side accessory bay fixed. Render just the back card, rear tray and molded cavity below the figure; no front window, props or character.
- `02-traits/regular/background-packaging/ck-s01-background-packaging-legendary-foil-window-front.png`
  **Prompt:** Charcoal heavyweight board, embossed antique-gold crown foil and coated black window frame; add a gold serial-panel blank for manually set design text. Isolate empty window carton on the mint canvas; export rear card/tray and front frame as aligned passes; keep figure cavity and right-side accessory bay fixed. Render only aligned front frame and restrained clear-window highlights; keep enough aperture transparency for the face, shoes, nameplate and bay.

### 6. Accessory

- `02-traits/regular/accessory/ck-s01-accessory-common-pocket-marker.png`
  **Prompt:** Pocket-sized black paint marker with acid-lime barrel wrap, a soft molded cap, no readable brand text. Isolate only the object(s) in the right tray bay, no glove or box; fit the published bay mask; leave head and figure unaffected.

- `02-traits/regular/accessory/ck-s01-accessory-rare-fat-cap-can.png`
  **Prompt:** Mini teal enamel refill can and one removable black spray cap with a clean oval nozzle insert. Isolate only the object(s) in the right tray bay, no glove or box; fit the published bay mask; leave head and figure unaffected.

- `02-traits/regular/accessory/ck-s01-accessory-ultra-rare-wildstyle-can.png`
  **Prompt:** Fuchsia metallic mini-can with a layered handstyle wrap and precisely molded interchangeable tracer cap. Isolate only the object(s) in the right tray bay, no glove or box; fit the published bay mask; leave head and figure unaffected.

- `02-traits/regular/accessory/ck-s01-accessory-legendary-crowned-refill.png`
  **Prompt:** Black-and-gold limited miniature aerosol with embossed crown badge, sculpted brass spare valve cap and tiny fabric cap pouch; use two predetermined tray recesses only. Isolate only the object(s) in the right tray bay, no glove or box; fit the published bay mask; leave head and figure unaffected.

### 7. Glasses

- `02-traits/regular/glasses/ck-s01-glasses-common-smoke-visor.png`
  **Prompt:** Slim smoked-polycarbonate lens and clean charcoal frame with faint transparency revealing the eyes. Isolate eyewear only; preserve bridge and eye-line anchors; no eyes or face; keep the central nozzle visible; reserve front and rear pass when needed.

- `02-traits/regular/glasses/ck-s01-glasses-rare-cyan-shades.png`
  **Prompt:** Cyan acetate frames with translucent aqua lenses, believable hinge pins and controlled edge reflections. Isolate eyewear only; preserve bridge and eye-line anchors; no eyes or face; keep the central nozzle visible; reserve front and rear pass when needed.

- `02-traits/regular/glasses/ck-s01-glasses-ultra-rare-pink-prisms.png`
  **Prompt:** Translucent fuchsia wraparound lenses with faceted prism temples and a dark frame that does not obscure the eyes. Isolate eyewear only; preserve bridge and eye-line anchors; no eyes or face; keep the central nozzle visible; reserve front and rear pass when needed.

- `02-traits/regular/glasses/ck-s01-glasses-legendary-gold-glints.png`
  **Prompt:** Champagne-gold wire and smoky amber gradient lenses, tiny milled hinges and elegant silhouette; no flat opaque glare. Isolate eyewear only; preserve bridge and eye-line anchors; no eyes or face; keep the central nozzle visible; reserve front and rear pass when needed.

### 8. Hats

- `02-traits/regular/hats/ck-s01-hats-common-plain-nozzle.png`
  **Prompt:** Low-profile graphite aerosol cap in molded polymer with one lime nozzle insert and fine rings in the metal base. Isolate cap, crown or headwear only. Match hat seat and nozzle clearance; physically mount any cap/nozzle included with this layer; never duplicate a nozzle from the head.

- `02-traits/regular/hats/ck-s01-hats-rare-cyan-cap.png`
  **Prompt:** Beveled cyan spray cap with black soft-grip grooves, anodized aluminum collar and a small centered brass nozzle. Isolate cap, crown or headwear only. Match hat seat and nozzle clearance; physically mount any cap/nozzle included with this layer; never duplicate a nozzle from the head.

- `02-traits/regular/hats/ck-s01-hats-ultra-rare-neon-crown.png`
  **Prompt:** Fuchsia beveled toy crown with asymmetrical drips, recessed polished-steel lip and a single pink nozzle. Isolate cap, crown or headwear only. Match hat seat and nozzle clearance; physically mount any cap/nozzle included with this layer; never duplicate a nozzle from the head.

- `02-traits/regular/hats/ck-s01-hats-legendary-royal-crown.png`
  **Prompt:** Cast-gold crown cap with three dimensional points, deliberate patina in creases, silver gasket line and a single recessed magenta nozzle. Isolate cap, crown or headwear only. Match hat seat and nozzle clearance; physically mount any cap/nozzle included with this layer; never duplicate a nozzle from the head.

### 9. Hands

- `02-traits/regular/hands/ck-s01-hands-common-vinyl.png`
  **Prompt:** Ivory soft-vinyl work gloves with shallow molding seams and softly lit knuckles. Isolate two hands only; no sleeves; fixed wrist anchors and consistent relaxed silhouette; no held object in default pose.

- `02-traits/regular/hands/ck-s01-hands-rare-ink-splatter.png`
  **Prompt:** Black-and-cream gloves with raised cyan overspray spots, rubberized pads and contrast seam piping. Isolate two hands only; no sleeves; fixed wrist anchors and consistent relaxed silhouette; no held object in default pose.

- `02-traits/regular/hands/ck-s01-hands-ultra-rare-paint-rings.png`
  **Prompt:** Ivory gloves with molded neon magenta drips and small translucent paint rings set flush against the fingers. Isolate two hands only; no sleeves; fixed wrist anchors and consistent relaxed silhouette; no held object in default pose.

- `02-traits/regular/hands/ck-s01-hands-legendary-brass-spark.png`
  **Prompt:** Cream vinyl gloves with tiny brass finger bands, matte contrast panels, controlled metallic paint flecks and crisp wrist transitions. Isolate two hands only; no sleeves; fixed wrist anchors and consistent relaxed silhouette; no held object in default pose.

### 10. Arms

- `02-traits/regular/arms/ck-s01-arms-common-knit-sleeves.png`
  **Prompt:** Heavy black varsity sleeves with cream ribbed cuffs and subtle seam displacement. Isolate both arms and sleeves only; no hands or jacket torso; same shoulder pitch, elbow clearance and cuff seam.

- `02-traits/regular/arms/ck-s01-arms-rare-cyan-patch.png`
  **Prompt:** Charcoal nylon sleeves with sewn cyan name-patch shapes and matched tonal cuffs. Isolate both arms and sleeves only; no hands or jacket torso; same shoulder pitch, elbow clearance and cuff seam.

- `02-traits/regular/arms/ck-s01-arms-ultra-rare-pink-panels.png`
  **Prompt:** Fuchsia and charcoal nylon panel sleeves, tonal ink drips on upper arms, reflective piping kept within silhouette. Isolate both arms and sleeves only; no hands or jacket torso; same shoulder pitch, elbow clearance and cuff seam.

- `02-traits/regular/arms/ck-s01-arms-legendary-royal-stitch.png`
  **Prompt:** Black leather varsity sleeves, golden crown embroidery, brass snap on the upper patch and premium black ribbed cuffs. Isolate both arms and sleeves only; no hands or jacket torso; same shoulder pitch, elbow clearance and cuff seam.

## 5. Seven Genesis characters | per-character prompts

One planned **1-of-1** recipe per character. Each gets independently exported signature layers to make the recipe auditable, but **do not put the signature layers in ordinary rolls**. Even when an allowed component looks similar, its fit and eligibility must be documented. Each heading gives the exact existing reference filename(s). Use the profile as an identity lock, not a prompt to overhaul the face.



### G01 · King Aerosol

**Existing reference:** Toxic Lime Spray-Can King Turnaround.png; King Aerosol T-Pose Turnaround.png  
**Identity lock:** The tall acid-lime can, vivid pink drips, integrated gold crown/nozzle and black varsity coat are identity locks.

**Views, marketing and assembly**

- `01-characters/g01-king-aerosol/ck-s01-g01-king-aerosol-front.png`
  **Prompt:** Render the neutral straight-on production master. Lock the camera, pose, fit anchors, and visible identity. Both hands and shoes must be visible. Center on the figure anchor in the boxed composition grid. Preserve King Aerosol’s reference identity. The tall acid-lime can, vivid pink drips, integrated gold crown/nozzle and black varsity coat are identity locks.

- `01-characters/g01-king-aerosol/ck-s01-g01-king-aerosol-left.png`
  **Prompt:** Rotate exactly 90 degrees to the character’s left from the same model, with the same stance, ortho scale and sole baseline. Show head/cap depth, shoe shape and jacket thickness. No mirrored right-view artwork. Preserve King Aerosol’s reference identity. The tall acid-lime can, vivid pink drips, integrated gold crown/nozzle and black varsity coat are identity locks.

- `01-characters/g01-king-aerosol/ck-s01-g01-king-aerosol-right.png`
  **Prompt:** Rotate exactly 90 degrees to the character’s right. Preserve real asymmetric patches, drips, closures and props rather than mirroring the left view. Preserve King Aerosol’s reference identity. The tall acid-lime can, vivid pink drips, integrated gold crown/nozzle and black varsity coat are identity locks.

- `01-characters/g01-king-aerosol/ck-s01-g01-king-aerosol-back.png`
  **Prompt:** Rotate exactly 180 degrees. Keep the same pose and centered alignment; preserve rear seams, heel details, jacket logo placement and can rim height. Preserve King Aerosol’s reference identity. The tall acid-lime can, vivid pink drips, integrated gold crown/nozzle and black varsity coat are identity locks.

- `01-characters/g01-king-aerosol/ck-s01-g01-king-aerosol-hero-3q.png`
  **Prompt:** Render a separate three-quarter studio hero shot of the same figure on true alpha. Reveal can depth and materials without hiding the nozzle, silhouette or both shoes. This image is for display, not for compositing. Preserve King Aerosol’s reference identity. The tall acid-lime can, vivid pink drips, integrated gold crown/nozzle and black varsity coat are identity locks.

- `01-characters/g01-king-aerosol/ck-s01-g01-king-aerosol-boxed-proof.png`
  **Prompt:** Composite the actual ten reviewed layers and packaging passes on the box grid. Keep the face and shoes readable, and fit the accessory into its own bay. Do not redraw the figure or fake a swappable layer. Front-on review proof, no studio background. Preserve King Aerosol’s reference identity. The tall acid-lime can, vivid pink drips, integrated gold crown/nozzle and black varsity coat are identity locks.

- `01-characters/g01-king-aerosol/ck-s01-g01-king-aerosol-boxed-hero.png`
  **Prompt:** Render a premium three-quarter retail product photograph of the exact approved carton and figure, with a visible molded tray and accessory bay. Dark clean studio backdrop, restrained plastic reflections, exact nameplate added afterward; not a mint layer. Preserve King Aerosol’s reference identity. The tall acid-lime can, vivid pink drips, integrated gold crown/nozzle and black varsity coat are identity locks.

- `01-characters/g01-king-aerosol/ck-s01-g01-king-aerosol-silhouette.png`
  **Prompt:** Derive a solid black alpha silhouette from this character’s approved front render. Preserve all edges, position and proportions; no lighting, interior holes filled by guesswork, glow or movement. Use for thumbnail and fit QA, not as final artwork.

**Ten signature slots**

- `01-characters/g01-king-aerosol/signature/ck-s01-g01-king-aerosol-head-genesis.png`
  **Prompt:** Lime aluminum face with iconic tight eyes and rolled collar. Isolate face shell, eyes and neck rim only, no crown or cap; keep existing eye line, hat seat and collar overlap. Match the approved King Aerosol front and keep all anchors unchanged.

- `01-characters/g01-king-aerosol/signature/ck-s01-g01-king-aerosol-body-genesis.png`
  **Prompt:** Lime-can cylinder and black varsity torso with wet pink drips. Isolate can cylinder and jacket torso only; no sleeves, arms, hands, head or legs; expose the aerosol cylinder and keep the shoulder and hip seams. Match the approved King Aerosol front and keep all anchors unchanged.

- `01-characters/g01-king-aerosol/signature/ck-s01-g01-king-aerosol-legs-genesis.png`
  **Prompt:** Black workwear trousers with pink thread at the cuff. Isolate both legs in one layer, no shoes; keep fixed hip and ankle centers, cuff overlap and stance. Match the approved King Aerosol front and keep all anchors unchanged.

- `01-characters/g01-king-aerosol/signature/ck-s01-g01-king-aerosol-feet-genesis.png`
  **Prompt:** Off-white and black skate shoes with translucent lime soles. Isolate render both shoes only in one layer; preserve ankle join, level soles, spacing and footprint; no floor or cast shadow. Match the approved King Aerosol front and keep all anchors unchanged.

- `01-characters/g01-king-aerosol/signature/ck-s01-g01-king-aerosol-background-packaging-genesis-back.png`
  **Prompt:** Charcoal window carton, acid-lime piping and black-on-black graffiti. Isolate empty window carton on the mint canvas; export rear card/tray and front frame as aligned passes; keep figure cavity and right-side accessory bay fixed. Match the approved King Aerosol front and keep all anchors unchanged. Render just the back card, rear tray and molded cavity below the figure; no front window, props or character.
- `01-characters/g01-king-aerosol/signature/ck-s01-g01-king-aerosol-background-packaging-genesis-front.png`
  **Prompt:** Charcoal window carton, acid-lime piping and black-on-black graffiti. Isolate empty window carton on the mint canvas; export rear card/tray and front frame as aligned passes; keep figure cavity and right-side accessory bay fixed. Match the approved King Aerosol front and keep all anchors unchanged. Render only aligned front frame and restrained clear-window highlights; keep enough aperture transparency for the face, shoes, nameplate and bay.

- `01-characters/g01-king-aerosol/signature/ck-s01-g01-king-aerosol-accessory-genesis.png`
  **Prompt:** Hot-pink spare nozzle and black crown drawstring pouch. Isolate only the object(s) in the right tray bay, no glove or box; fit the published bay mask; leave head and figure unaffected. Match the approved King Aerosol front and keep all anchors unchanged.

- `01-characters/g01-king-aerosol/signature/ck-s01-g01-king-aerosol-glasses-genesis.png`
  **Prompt:** Very low-profile smoke lenses with pink bridge, keep eyes readable. Isolate eyewear only; preserve bridge and eye-line anchors; no eyes or face; keep the central nozzle visible; reserve front and rear pass when needed. Match the approved King Aerosol front and keep all anchors unchanged.

- `01-characters/g01-king-aerosol/signature/ck-s01-g01-king-aerosol-hats-genesis.png`
  **Prompt:** Sculpted three-point gold crown with one recessed pink nozzle. Isolate cap, crown or headwear only. Match hat seat and nozzle clearance; physically mount any cap/nozzle included with this layer; never duplicate a nozzle from the head. Match the approved King Aerosol front and keep all anchors unchanged.

- `01-characters/g01-king-aerosol/signature/ck-s01-g01-king-aerosol-hands-genesis.png`
  **Prompt:** Ivory vinyl gloves with controlled wet-look pink drips. Isolate two hands only; no sleeves; fixed wrist anchors and consistent relaxed silhouette; no held object in default pose. Match the approved King Aerosol front and keep all anchors unchanged.

- `01-characters/g01-king-aerosol/signature/ck-s01-g01-king-aerosol-arms-genesis.png`
  **Prompt:** Black varsity sleeves with gold crown patches and striped cuffs. Isolate both arms and sleeves only; no hands or jacket torso; same shoulder pitch, elbow clearance and cuff seam. Match the approved King Aerosol front and keep all anchors unchanged.

### G02 · Cap Crusher

**Existing reference:** Concrete Kingz Cap Crusher Turnaround-3.png; compare Cap Crusher Character Turnaround-1.png and Cap Crusher_ The Pressure Pro.png  
**Identity lock:** Use the corrected lime-green stepped-cap identity. Compare the versions and preserve the reference proportions and stepped cap, not a generic replacement.

**Views, marketing and assembly**

- `01-characters/g02-cap-crusher/ck-s01-g02-cap-crusher-front.png`
  **Prompt:** Render the neutral straight-on production master. Lock the camera, pose, fit anchors, and visible identity. Both hands and shoes must be visible. Center on the figure anchor in the boxed composition grid. Preserve Cap Crusher’s reference identity. Use the corrected lime-green stepped-cap identity. Compare the versions and preserve the reference proportions and stepped cap, not a generic replacement.

- `01-characters/g02-cap-crusher/ck-s01-g02-cap-crusher-left.png`
  **Prompt:** Rotate exactly 90 degrees to the character’s left from the same model, with the same stance, ortho scale and sole baseline. Show head/cap depth, shoe shape and jacket thickness. No mirrored right-view artwork. Preserve Cap Crusher’s reference identity. Use the corrected lime-green stepped-cap identity. Compare the versions and preserve the reference proportions and stepped cap, not a generic replacement.

- `01-characters/g02-cap-crusher/ck-s01-g02-cap-crusher-right.png`
  **Prompt:** Rotate exactly 90 degrees to the character’s right. Preserve real asymmetric patches, drips, closures and props rather than mirroring the left view. Preserve Cap Crusher’s reference identity. Use the corrected lime-green stepped-cap identity. Compare the versions and preserve the reference proportions and stepped cap, not a generic replacement.

- `01-characters/g02-cap-crusher/ck-s01-g02-cap-crusher-back.png`
  **Prompt:** Rotate exactly 180 degrees. Keep the same pose and centered alignment; preserve rear seams, heel details, jacket logo placement and can rim height. Preserve Cap Crusher’s reference identity. Use the corrected lime-green stepped-cap identity. Compare the versions and preserve the reference proportions and stepped cap, not a generic replacement.

- `01-characters/g02-cap-crusher/ck-s01-g02-cap-crusher-hero-3q.png`
  **Prompt:** Render a separate three-quarter studio hero shot of the same figure on true alpha. Reveal can depth and materials without hiding the nozzle, silhouette or both shoes. This image is for display, not for compositing. Preserve Cap Crusher’s reference identity. Use the corrected lime-green stepped-cap identity. Compare the versions and preserve the reference proportions and stepped cap, not a generic replacement.

- `01-characters/g02-cap-crusher/ck-s01-g02-cap-crusher-boxed-proof.png`
  **Prompt:** Composite the actual ten reviewed layers and packaging passes on the box grid. Keep the face and shoes readable, and fit the accessory into its own bay. Do not redraw the figure or fake a swappable layer. Front-on review proof, no studio background. Preserve Cap Crusher’s reference identity. Use the corrected lime-green stepped-cap identity. Compare the versions and preserve the reference proportions and stepped cap, not a generic replacement.

- `01-characters/g02-cap-crusher/ck-s01-g02-cap-crusher-boxed-hero.png`
  **Prompt:** Render a premium three-quarter retail product photograph of the exact approved carton and figure, with a visible molded tray and accessory bay. Dark clean studio backdrop, restrained plastic reflections, exact nameplate added afterward; not a mint layer. Preserve Cap Crusher’s reference identity. Use the corrected lime-green stepped-cap identity. Compare the versions and preserve the reference proportions and stepped cap, not a generic replacement.

- `01-characters/g02-cap-crusher/ck-s01-g02-cap-crusher-silhouette.png`
  **Prompt:** Derive a solid black alpha silhouette from this character’s approved front render. Preserve all edges, position and proportions; no lighting, interior holes filled by guesswork, glow or movement. Use for thumbnail and fit QA, not as final artwork.

**Ten signature slots**

- `01-characters/g02-cap-crusher/signature/ck-s01-g02-cap-crusher-head-genesis.png`
  **Prompt:** Lime-green face panel with the original expression and visible aluminum lip. Isolate face shell, eyes and neck rim only, no crown or cap; keep existing eye line, hat seat and collar overlap. Match the approved Cap Crusher front and keep all anchors unchanged.

- `01-characters/g02-cap-crusher/signature/ck-s01-g02-cap-crusher-body-genesis.png`
  **Prompt:** Pressure-can shell and charcoal pro-shop vest, painted gauge decal on torso. Isolate can cylinder and jacket torso only; no sleeves, arms, hands, head or legs; expose the aerosol cylinder and keep the shoulder and hip seams. Match the approved Cap Crusher front and keep all anchors unchanged.

- `01-characters/g02-cap-crusher/signature/ck-s01-g02-cap-crusher-legs-genesis.png`
  **Prompt:** Black utility trousers with ribbed reinforced knees. Isolate both legs in one layer, no shoes; keep fixed hip and ankle centers, cuff overlap and stance. Match the approved Cap Crusher front and keep all anchors unchanged.

- `01-characters/g02-cap-crusher/signature/ck-s01-g02-cap-crusher-feet-genesis.png`
  **Prompt:** Heavy skate shoes with lime molded tread and charcoal toe caps. Isolate render both shoes only in one layer; preserve ankle join, level soles, spacing and footprint; no floor or cast shadow. Match the approved Cap Crusher front and keep all anchors unchanged.

- `01-characters/g02-cap-crusher/signature/ck-s01-g02-cap-crusher-background-packaging-genesis-back.png`
  **Prompt:** Lime-edged pressure-series tray with right-side cap recess. Isolate empty window carton on the mint canvas; export rear card/tray and front frame as aligned passes; keep figure cavity and right-side accessory bay fixed. Match the approved Cap Crusher front and keep all anchors unchanged. Render just the back card, rear tray and molded cavity below the figure; no front window, props or character.
- `01-characters/g02-cap-crusher/signature/ck-s01-g02-cap-crusher-background-packaging-genesis-front.png`
  **Prompt:** Lime-edged pressure-series tray with right-side cap recess. Isolate empty window carton on the mint canvas; export rear card/tray and front frame as aligned passes; keep figure cavity and right-side accessory bay fixed. Match the approved Cap Crusher front and keep all anchors unchanged. Render only aligned front frame and restrained clear-window highlights; keep enough aperture transparency for the face, shoes, nameplate and bay.

- `01-characters/g02-cap-crusher/signature/ck-s01-g02-cap-crusher-accessory-genesis.png`
  **Prompt:** Spare stepped cap with a ribbed black grip. Isolate only the object(s) in the right tray bay, no glove or box; fit the published bay mask; leave head and figure unaffected. Match the approved Cap Crusher front and keep all anchors unchanged.

- `01-characters/g02-cap-crusher/signature/ck-s01-g02-cap-crusher-glasses-genesis.png`
  **Prompt:** Slim transparent lime safety-style lens, maintain clear eye line. Isolate eyewear only; preserve bridge and eye-line anchors; no eyes or face; keep the central nozzle visible; reserve front and rear pass when needed. Match the approved Cap Crusher front and keep all anchors unchanged.

- `01-characters/g02-cap-crusher/signature/ck-s01-g02-cap-crusher-hats-genesis.png`
  **Prompt:** Original bulky stepped lime cap; age only its recessed rings. Isolate cap, crown or headwear only. Match hat seat and nozzle clearance; physically mount any cap/nozzle included with this layer; never duplicate a nozzle from the head. Match the approved Cap Crusher front and keep all anchors unchanged.

- `01-characters/g02-cap-crusher/signature/ck-s01-g02-cap-crusher-hands-genesis.png`
  **Prompt:** Graphite grippy gloves with lime knuckle inserts. Isolate two hands only; no sleeves; fixed wrist anchors and consistent relaxed silhouette; no held object in default pose. Match the approved Cap Crusher front and keep all anchors unchanged.

- `01-characters/g02-cap-crusher/signature/ck-s01-g02-cap-crusher-arms-genesis.png`
  **Prompt:** Charcoal sleeves with embroidered stepped-cap badge. Isolate both arms and sleeves only; no hands or jacket torso; same shoulder pitch, elbow clearance and cuff seam. Match the approved Cap Crusher front and keep all anchors unchanged.

### G03 · Paint Phantom

**Existing reference:** Neon Paint Phantom Turnaround Collectible.png  
**Identity lock:** Keep the original silhouette and expression. Use frosted finishes and cold highlight contrast; avoid free-floating smoke.

**Views, marketing and assembly**

- `01-characters/g03-paint-phantom/ck-s01-g03-paint-phantom-front.png`
  **Prompt:** Render the neutral straight-on production master. Lock the camera, pose, fit anchors, and visible identity. Both hands and shoes must be visible. Center on the figure anchor in the boxed composition grid. Preserve Paint Phantom’s reference identity. Keep the original silhouette and expression. Use frosted finishes and cold highlight contrast; avoid free-floating smoke.

- `01-characters/g03-paint-phantom/ck-s01-g03-paint-phantom-left.png`
  **Prompt:** Rotate exactly 90 degrees to the character’s left from the same model, with the same stance, ortho scale and sole baseline. Show head/cap depth, shoe shape and jacket thickness. No mirrored right-view artwork. Preserve Paint Phantom’s reference identity. Keep the original silhouette and expression. Use frosted finishes and cold highlight contrast; avoid free-floating smoke.

- `01-characters/g03-paint-phantom/ck-s01-g03-paint-phantom-right.png`
  **Prompt:** Rotate exactly 90 degrees to the character’s right. Preserve real asymmetric patches, drips, closures and props rather than mirroring the left view. Preserve Paint Phantom’s reference identity. Keep the original silhouette and expression. Use frosted finishes and cold highlight contrast; avoid free-floating smoke.

- `01-characters/g03-paint-phantom/ck-s01-g03-paint-phantom-back.png`
  **Prompt:** Rotate exactly 180 degrees. Keep the same pose and centered alignment; preserve rear seams, heel details, jacket logo placement and can rim height. Preserve Paint Phantom’s reference identity. Keep the original silhouette and expression. Use frosted finishes and cold highlight contrast; avoid free-floating smoke.

- `01-characters/g03-paint-phantom/ck-s01-g03-paint-phantom-hero-3q.png`
  **Prompt:** Render a separate three-quarter studio hero shot of the same figure on true alpha. Reveal can depth and materials without hiding the nozzle, silhouette or both shoes. This image is for display, not for compositing. Preserve Paint Phantom’s reference identity. Keep the original silhouette and expression. Use frosted finishes and cold highlight contrast; avoid free-floating smoke.

- `01-characters/g03-paint-phantom/ck-s01-g03-paint-phantom-boxed-proof.png`
  **Prompt:** Composite the actual ten reviewed layers and packaging passes on the box grid. Keep the face and shoes readable, and fit the accessory into its own bay. Do not redraw the figure or fake a swappable layer. Front-on review proof, no studio background. Preserve Paint Phantom’s reference identity. Keep the original silhouette and expression. Use frosted finishes and cold highlight contrast; avoid free-floating smoke.

- `01-characters/g03-paint-phantom/ck-s01-g03-paint-phantom-boxed-hero.png`
  **Prompt:** Render a premium three-quarter retail product photograph of the exact approved carton and figure, with a visible molded tray and accessory bay. Dark clean studio backdrop, restrained plastic reflections, exact nameplate added afterward; not a mint layer. Preserve Paint Phantom’s reference identity. Keep the original silhouette and expression. Use frosted finishes and cold highlight contrast; avoid free-floating smoke.

- `01-characters/g03-paint-phantom/ck-s01-g03-paint-phantom-silhouette.png`
  **Prompt:** Derive a solid black alpha silhouette from this character’s approved front render. Preserve all edges, position and proportions; no lighting, interior holes filled by guesswork, glow or movement. Use for thumbnail and fit QA, not as final artwork.

**Ten signature slots**

- `01-characters/g03-paint-phantom/signature/ck-s01-g03-paint-phantom-head-genesis.png`
  **Prompt:** Frosted smoke-gray face panel with cold pigment edge accents. Isolate face shell, eyes and neck rim only, no crown or cap; keep existing eye line, hat seat and collar overlap. Match the approved Paint Phantom front and keep all anchors unchanged.

- `01-characters/g03-paint-phantom/signature/ck-s01-g03-paint-phantom-body-genesis.png`
  **Prompt:** Satin graphite can and dark technical jacket with contained blue drip accents. Isolate can cylinder and jacket torso only; no sleeves, arms, hands, head or legs; expose the aerosol cylinder and keep the shoulder and hip seams. Match the approved Paint Phantom front and keep all anchors unchanged.

- `01-characters/g03-paint-phantom/signature/ck-s01-g03-paint-phantom-legs-genesis.png`
  **Prompt:** Charcoal soft-shell legs with deep blue knee seams. Isolate both legs in one layer, no shoes; keep fixed hip and ankle centers, cuff overlap and stance. Match the approved Paint Phantom front and keep all anchors unchanged.

- `01-characters/g03-paint-phantom/signature/ck-s01-g03-paint-phantom-feet-genesis.png`
  **Prompt:** Midnight shoes with ice-blue cast-rubber inserts. Isolate render both shoes only in one layer; preserve ankle join, level soles, spacing and footprint; no floor or cast shadow. Match the approved Paint Phantom front and keep all anchors unchanged.

- `01-characters/g03-paint-phantom/signature/ck-s01-g03-paint-phantom-background-packaging-genesis-back.png`
  **Prompt:** Charcoal window carton with frosted-look edge framing and dark blue foil backing. Isolate empty window carton on the mint canvas; export rear card/tray and front frame as aligned passes; keep figure cavity and right-side accessory bay fixed. Match the approved Paint Phantom front and keep all anchors unchanged. Render just the back card, rear tray and molded cavity below the figure; no front window, props or character.
- `01-characters/g03-paint-phantom/signature/ck-s01-g03-paint-phantom-background-packaging-genesis-front.png`
  **Prompt:** Charcoal window carton with frosted-look edge framing and dark blue foil backing. Isolate empty window carton on the mint canvas; export rear card/tray and front frame as aligned passes; keep figure cavity and right-side accessory bay fixed. Match the approved Paint Phantom front and keep all anchors unchanged. Render only aligned front frame and restrained clear-window highlights; keep enough aperture transparency for the face, shoes, nameplate and bay.

- `01-characters/g03-paint-phantom/signature/ck-s01-g03-paint-phantom-accessory-genesis.png`
  **Prompt:** Frosted spare nozzle and ink sample vial secured side by side in bay. Isolate only the object(s) in the right tray bay, no glove or box; fit the published bay mask; leave head and figure unaffected. Match the approved Paint Phantom front and keep all anchors unchanged.

- `01-characters/g03-paint-phantom/signature/ck-s01-g03-paint-phantom-glasses-genesis.png`
  **Prompt:** Smoke-blue lenses with slight translucent bevel. Isolate eyewear only; preserve bridge and eye-line anchors; no eyes or face; keep the central nozzle visible; reserve front and rear pass when needed. Match the approved Paint Phantom front and keep all anchors unchanged.

- `01-characters/g03-paint-phantom/signature/ck-s01-g03-paint-phantom-hats-genesis.png`
  **Prompt:** Reference-matched cap with low cold-blue accent and one centered nozzle. Isolate cap, crown or headwear only. Match hat seat and nozzle clearance; physically mount any cap/nozzle included with this layer; never duplicate a nozzle from the head. Match the approved Paint Phantom front and keep all anchors unchanged.

- `01-characters/g03-paint-phantom/signature/ck-s01-g03-paint-phantom-hands-genesis.png`
  **Prompt:** Smoke-gray gloves with soft cobalt molded pads. Isolate two hands only; no sleeves; fixed wrist anchors and consistent relaxed silhouette; no held object in default pose. Match the approved Paint Phantom front and keep all anchors unchanged.

- `01-characters/g03-paint-phantom/signature/ck-s01-g03-paint-phantom-arms-genesis.png`
  **Prompt:** Technical sleeves with tonal phantom tags and midnight cuffs. Isolate both arms and sleeves only; no hands or jacket torso; same shoulder pitch, elbow clearance and cuff seam. Match the approved Paint Phantom front and keep all anchors unchanged.

### G04 · Drip Dame

**Existing reference:** Drip Dame Character Turnaround.png  
**Identity lock:** Match the original face and outfit silhouette. Build a glossy two-tone enamel and disciplined paint drips that end before the joins.

**Views, marketing and assembly**

- `01-characters/g04-drip-dame/ck-s01-g04-drip-dame-front.png`
  **Prompt:** Render the neutral straight-on production master. Lock the camera, pose, fit anchors, and visible identity. Both hands and shoes must be visible. Center on the figure anchor in the boxed composition grid. Preserve Drip Dame’s reference identity. Match the original face and outfit silhouette. Build a glossy two-tone enamel and disciplined paint drips that end before the joins.

- `01-characters/g04-drip-dame/ck-s01-g04-drip-dame-left.png`
  **Prompt:** Rotate exactly 90 degrees to the character’s left from the same model, with the same stance, ortho scale and sole baseline. Show head/cap depth, shoe shape and jacket thickness. No mirrored right-view artwork. Preserve Drip Dame’s reference identity. Match the original face and outfit silhouette. Build a glossy two-tone enamel and disciplined paint drips that end before the joins.

- `01-characters/g04-drip-dame/ck-s01-g04-drip-dame-right.png`
  **Prompt:** Rotate exactly 90 degrees to the character’s right. Preserve real asymmetric patches, drips, closures and props rather than mirroring the left view. Preserve Drip Dame’s reference identity. Match the original face and outfit silhouette. Build a glossy two-tone enamel and disciplined paint drips that end before the joins.

- `01-characters/g04-drip-dame/ck-s01-g04-drip-dame-back.png`
  **Prompt:** Rotate exactly 180 degrees. Keep the same pose and centered alignment; preserve rear seams, heel details, jacket logo placement and can rim height. Preserve Drip Dame’s reference identity. Match the original face and outfit silhouette. Build a glossy two-tone enamel and disciplined paint drips that end before the joins.

- `01-characters/g04-drip-dame/ck-s01-g04-drip-dame-hero-3q.png`
  **Prompt:** Render a separate three-quarter studio hero shot of the same figure on true alpha. Reveal can depth and materials without hiding the nozzle, silhouette or both shoes. This image is for display, not for compositing. Preserve Drip Dame’s reference identity. Match the original face and outfit silhouette. Build a glossy two-tone enamel and disciplined paint drips that end before the joins.

- `01-characters/g04-drip-dame/ck-s01-g04-drip-dame-boxed-proof.png`
  **Prompt:** Composite the actual ten reviewed layers and packaging passes on the box grid. Keep the face and shoes readable, and fit the accessory into its own bay. Do not redraw the figure or fake a swappable layer. Front-on review proof, no studio background. Preserve Drip Dame’s reference identity. Match the original face and outfit silhouette. Build a glossy two-tone enamel and disciplined paint drips that end before the joins.

- `01-characters/g04-drip-dame/ck-s01-g04-drip-dame-boxed-hero.png`
  **Prompt:** Render a premium three-quarter retail product photograph of the exact approved carton and figure, with a visible molded tray and accessory bay. Dark clean studio backdrop, restrained plastic reflections, exact nameplate added afterward; not a mint layer. Preserve Drip Dame’s reference identity. Match the original face and outfit silhouette. Build a glossy two-tone enamel and disciplined paint drips that end before the joins.

- `01-characters/g04-drip-dame/ck-s01-g04-drip-dame-silhouette.png`
  **Prompt:** Derive a solid black alpha silhouette from this character’s approved front render. Preserve all edges, position and proportions; no lighting, interior holes filled by guesswork, glow or movement. Use for thumbnail and fit QA, not as final artwork.

**Ten signature slots**

- `01-characters/g04-drip-dame/signature/ck-s01-g04-drip-dame-head-genesis.png`
  **Prompt:** Reference-matched face panel with deep rose enamel and clear molded eyes. Isolate face shell, eyes and neck rim only, no crown or cap; keep existing eye line, hat seat and collar overlap. Match the approved Drip Dame front and keep all anchors unchanged.

- `01-characters/g04-drip-dame/signature/ck-s01-g04-drip-dame-body-genesis.png`
  **Prompt:** Lacquered pink shell and tailored streetwear jacket torso with raised drips. Isolate can cylinder and jacket torso only; no sleeves, arms, hands, head or legs; expose the aerosol cylinder and keep the shoulder and hip seams. Match the approved Drip Dame front and keep all anchors unchanged.

- `01-characters/g04-drip-dame/signature/ck-s01-g04-drip-dame-legs-genesis.png`
  **Prompt:** Dark fitted workwear with berry stitched panels. Isolate both legs in one layer, no shoes; keep fixed hip and ankle centers, cuff overlap and stance. Match the approved Drip Dame front and keep all anchors unchanged.

- `01-characters/g04-drip-dame/signature/ck-s01-g04-drip-dame-feet-genesis.png`
  **Prompt:** Rose and cream skate sneakers with translucent grape heels. Isolate render both shoes only in one layer; preserve ankle join, level soles, spacing and footprint; no floor or cast shadow. Match the approved Drip Dame front and keep all anchors unchanged.

- `01-characters/g04-drip-dame/signature/ck-s01-g04-drip-dame-background-packaging-genesis-back.png`
  **Prompt:** Black window carton with fuchsia spot gloss and a blush molded tray. Isolate empty window carton on the mint canvas; export rear card/tray and front frame as aligned passes; keep figure cavity and right-side accessory bay fixed. Match the approved Drip Dame front and keep all anchors unchanged. Render just the back card, rear tray and molded cavity below the figure; no front window, props or character.
- `01-characters/g04-drip-dame/signature/ck-s01-g04-drip-dame-background-packaging-genesis-front.png`
  **Prompt:** Black window carton with fuchsia spot gloss and a blush molded tray. Isolate empty window carton on the mint canvas; export rear card/tray and front frame as aligned passes; keep figure cavity and right-side accessory bay fixed. Match the approved Drip Dame front and keep all anchors unchanged. Render only aligned front frame and restrained clear-window highlights; keep enough aperture transparency for the face, shoes, nameplate and bay.

- `01-characters/g04-drip-dame/signature/ck-s01-g04-drip-dame-accessory-genesis.png`
  **Prompt:** Mini paint dripper bottle and one removable nozzle parked in bay. Isolate only the object(s) in the right tray bay, no glove or box; fit the published bay mask; leave head and figure unaffected. Match the approved Drip Dame front and keep all anchors unchanged.

- `01-characters/g04-drip-dame/signature/ck-s01-g04-drip-dame-glasses-genesis.png`
  **Prompt:** Thin berry gradient acetate with transparent light-zone lens. Isolate eyewear only; preserve bridge and eye-line anchors; no eyes or face; keep the central nozzle visible; reserve front and rear pass when needed. Match the approved Drip Dame front and keep all anchors unchanged.

- `01-characters/g04-drip-dame/signature/ck-s01-g04-drip-dame-hats-genesis.png`
  **Prompt:** Reference-matched sculpted headwear with a single rounded nozzle insert where appropriate. Isolate cap, crown or headwear only. Match hat seat and nozzle clearance; physically mount any cap/nozzle included with this layer; never duplicate a nozzle from the head. Match the approved Drip Dame front and keep all anchors unchanged.

- `01-characters/g04-drip-dame/signature/ck-s01-g04-drip-dame-hands-genesis.png`
  **Prompt:** Cream gloves with black palms and rose paint drips. Isolate two hands only; no sleeves; fixed wrist anchors and consistent relaxed silhouette; no held object in default pose. Match the approved Drip Dame front and keep all anchors unchanged.

- `01-characters/g04-drip-dame/signature/ck-s01-g04-drip-dame-arms-genesis.png`
  **Prompt:** Streetwear sleeves with satin rose piping and sharp fitted cuffs. Isolate both arms and sleeves only; no hands or jacket torso; same shoulder pitch, elbow clearance and cuff seam. Match the approved Drip Dame front and keep all anchors unchanged.

### G05 · Stencil Sage

**Existing reference:** Stencil Sage_ Graffiti Frame Turnaround.png  
**Identity lock:** Preserve the approved oversized rectangular stencil head, purple eyewear and caution-yellow accents. Do not turn the head into a standard cylinder. Keep aerosol hardware or graphics elsewhere on the design.

**Views, marketing and assembly**

- `01-characters/g05-stencil-sage/ck-s01-g05-stencil-sage-front.png`
  **Prompt:** Render the neutral straight-on production master. Lock the camera, pose, fit anchors, and visible identity. Both hands and shoes must be visible. Center on the figure anchor in the boxed composition grid. Preserve Stencil Sage’s reference identity. Preserve the approved oversized rectangular stencil head, purple eyewear and caution-yellow accents. Do not turn the head into a standard cylinder. Keep aerosol hardware or graphics elsewhere on the design.

- `01-characters/g05-stencil-sage/ck-s01-g05-stencil-sage-left.png`
  **Prompt:** Rotate exactly 90 degrees to the character’s left from the same model, with the same stance, ortho scale and sole baseline. Show head/cap depth, shoe shape and jacket thickness. No mirrored right-view artwork. Preserve Stencil Sage’s reference identity. Preserve the approved oversized rectangular stencil head, purple eyewear and caution-yellow accents. Do not turn the head into a standard cylinder. Keep aerosol hardware or graphics elsewhere on the design.

- `01-characters/g05-stencil-sage/ck-s01-g05-stencil-sage-right.png`
  **Prompt:** Rotate exactly 90 degrees to the character’s right. Preserve real asymmetric patches, drips, closures and props rather than mirroring the left view. Preserve Stencil Sage’s reference identity. Preserve the approved oversized rectangular stencil head, purple eyewear and caution-yellow accents. Do not turn the head into a standard cylinder. Keep aerosol hardware or graphics elsewhere on the design.

- `01-characters/g05-stencil-sage/ck-s01-g05-stencil-sage-back.png`
  **Prompt:** Rotate exactly 180 degrees. Keep the same pose and centered alignment; preserve rear seams, heel details, jacket logo placement and can rim height. Preserve Stencil Sage’s reference identity. Preserve the approved oversized rectangular stencil head, purple eyewear and caution-yellow accents. Do not turn the head into a standard cylinder. Keep aerosol hardware or graphics elsewhere on the design.

- `01-characters/g05-stencil-sage/ck-s01-g05-stencil-sage-hero-3q.png`
  **Prompt:** Render a separate three-quarter studio hero shot of the same figure on true alpha. Reveal can depth and materials without hiding the nozzle, silhouette or both shoes. This image is for display, not for compositing. Preserve Stencil Sage’s reference identity. Preserve the approved oversized rectangular stencil head, purple eyewear and caution-yellow accents. Do not turn the head into a standard cylinder. Keep aerosol hardware or graphics elsewhere on the design.

- `01-characters/g05-stencil-sage/ck-s01-g05-stencil-sage-boxed-proof.png`
  **Prompt:** Composite the actual ten reviewed layers and packaging passes on the box grid. Keep the face and shoes readable, and fit the accessory into its own bay. Do not redraw the figure or fake a swappable layer. Front-on review proof, no studio background. Preserve Stencil Sage’s reference identity. Preserve the approved oversized rectangular stencil head, purple eyewear and caution-yellow accents. Do not turn the head into a standard cylinder. Keep aerosol hardware or graphics elsewhere on the design.

- `01-characters/g05-stencil-sage/ck-s01-g05-stencil-sage-boxed-hero.png`
  **Prompt:** Render a premium three-quarter retail product photograph of the exact approved carton and figure, with a visible molded tray and accessory bay. Dark clean studio backdrop, restrained plastic reflections, exact nameplate added afterward; not a mint layer. Preserve Stencil Sage’s reference identity. Preserve the approved oversized rectangular stencil head, purple eyewear and caution-yellow accents. Do not turn the head into a standard cylinder. Keep aerosol hardware or graphics elsewhere on the design.

- `01-characters/g05-stencil-sage/ck-s01-g05-stencil-sage-silhouette.png`
  **Prompt:** Derive a solid black alpha silhouette from this character’s approved front render. Preserve all edges, position and proportions; no lighting, interior holes filled by guesswork, glow or movement. Use for thumbnail and fit QA, not as final artwork.

**Ten signature slots**

- `01-characters/g05-stencil-sage/signature/ck-s01-g05-stencil-sage-head-genesis.png`
  **Prompt:** Rectangular stencil head with physically cut plate edges, deep frame and hidden joins; no eyewear baked in. Isolate face shell, eyes and neck rim only, no crown or cap; keep existing eye line, hat seat and collar overlap. Match the approved Stencil Sage front and keep all anchors unchanged.

- `01-characters/g05-stencil-sage/signature/ck-s01-g05-stencil-sage-body-genesis.png`
  **Prompt:** Reference-matched workwear torso with tiered spray-label textures and caution-yellow stencil panels. Isolate can cylinder and jacket torso only; no sleeves, arms, hands, head or legs; expose the aerosol cylinder and keep the shoulder and hip seams. Match the approved Stencil Sage front and keep all anchors unchanged.

- `01-characters/g05-stencil-sage/signature/ck-s01-g05-stencil-sage-legs-genesis.png`
  **Prompt:** Dark utility legs with short straight cuffs and stencil patching. Isolate both legs in one layer, no shoes; keep fixed hip and ankle centers, cuff overlap and stance. Match the approved Stencil Sage front and keep all anchors unchanged.

- `01-characters/g05-stencil-sage/signature/ck-s01-g05-stencil-sage-feet-genesis.png`
  **Prompt:** Black work-skate shoes with caution-yellow toe detailing. Isolate render both shoes only in one layer; preserve ankle join, level soles, spacing and footprint; no floor or cast shadow. Match the approved Stencil Sage front and keep all anchors unchanged.

- `01-characters/g05-stencil-sage/signature/ck-s01-g05-stencil-sage-background-packaging-genesis-back.png`
  **Prompt:** Window carton with stencil-cut graphic border and a flat stencil accessory recess. Isolate empty window carton on the mint canvas; export rear card/tray and front frame as aligned passes; keep figure cavity and right-side accessory bay fixed. Match the approved Stencil Sage front and keep all anchors unchanged. Render just the back card, rear tray and molded cavity below the figure; no front window, props or character.
- `01-characters/g05-stencil-sage/signature/ck-s01-g05-stencil-sage-background-packaging-genesis-front.png`
  **Prompt:** Window carton with stencil-cut graphic border and a flat stencil accessory recess. Isolate empty window carton on the mint canvas; export rear card/tray and front frame as aligned passes; keep figure cavity and right-side accessory bay fixed. Match the approved Stencil Sage front and keep all anchors unchanged. Render only aligned front frame and restrained clear-window highlights; keep enough aperture transparency for the face, shoes, nameplate and bay.

- `01-characters/g05-stencil-sage/signature/ck-s01-g05-stencil-sage-accessory-genesis.png`
  **Prompt:** Mini die-cut stencil panel and a low-profile paint marker. Isolate only the object(s) in the right tray bay, no glove or box; fit the published bay mask; leave head and figure unaffected. Match the approved Stencil Sage front and keep all anchors unchanged.

- `01-characters/g05-stencil-sage/signature/ck-s01-g05-stencil-sage-glasses-genesis.png`
  **Prompt:** Original purple frames with molded hinges and transparent violet lenses. Isolate eyewear only; preserve bridge and eye-line anchors; no eyes or face; keep the central nozzle visible; reserve front and rear pass when needed. Match the approved Stencil Sage front and keep all anchors unchanged.

- `01-characters/g05-stencil-sage/signature/ck-s01-g05-stencil-sage-hats-genesis.png`
  **Prompt:** Custom stencil-frame compatible low-profile top trim; never change the rectangular silhouette. Isolate cap, crown or headwear only. Match hat seat and nozzle clearance; physically mount any cap/nozzle included with this layer; never duplicate a nozzle from the head. Match the approved Stencil Sage front and keep all anchors unchanged.

- `01-characters/g05-stencil-sage/signature/ck-s01-g05-stencil-sage-hands-genesis.png`
  **Prompt:** Textured graphic-work gloves with light purple pads. Isolate two hands only; no sleeves; fixed wrist anchors and consistent relaxed silhouette; no held object in default pose. Match the approved Stencil Sage front and keep all anchors unchanged.

- `01-characters/g05-stencil-sage/signature/ck-s01-g05-stencil-sage-arms-genesis.png`
  **Prompt:** Coarse-weave charcoal sleeves with yellow painted stencil stripes. Isolate both arms and sleeves only; no hands or jacket torso; same shoulder pitch, elbow clearance and cuff seam. Match the approved Stencil Sage front and keep all anchors unchanged.

### G06 · Tape Titan

**Existing reference:** Tape Titan Character Turnaround.png  
**Identity lock:** Preserve the source shape and expression. Add convincing torn tape textures and arrangement, without rough alpha edges.

**Views, marketing and assembly**

- `01-characters/g06-tape-titan/ck-s01-g06-tape-titan-front.png`
  **Prompt:** Render the neutral straight-on production master. Lock the camera, pose, fit anchors, and visible identity. Both hands and shoes must be visible. Center on the figure anchor in the boxed composition grid. Preserve Tape Titan’s reference identity. Preserve the source shape and expression. Add convincing torn tape textures and arrangement, without rough alpha edges.

- `01-characters/g06-tape-titan/ck-s01-g06-tape-titan-left.png`
  **Prompt:** Rotate exactly 90 degrees to the character’s left from the same model, with the same stance, ortho scale and sole baseline. Show head/cap depth, shoe shape and jacket thickness. No mirrored right-view artwork. Preserve Tape Titan’s reference identity. Preserve the source shape and expression. Add convincing torn tape textures and arrangement, without rough alpha edges.

- `01-characters/g06-tape-titan/ck-s01-g06-tape-titan-right.png`
  **Prompt:** Rotate exactly 90 degrees to the character’s right. Preserve real asymmetric patches, drips, closures and props rather than mirroring the left view. Preserve Tape Titan’s reference identity. Preserve the source shape and expression. Add convincing torn tape textures and arrangement, without rough alpha edges.

- `01-characters/g06-tape-titan/ck-s01-g06-tape-titan-back.png`
  **Prompt:** Rotate exactly 180 degrees. Keep the same pose and centered alignment; preserve rear seams, heel details, jacket logo placement and can rim height. Preserve Tape Titan’s reference identity. Preserve the source shape and expression. Add convincing torn tape textures and arrangement, without rough alpha edges.

- `01-characters/g06-tape-titan/ck-s01-g06-tape-titan-hero-3q.png`
  **Prompt:** Render a separate three-quarter studio hero shot of the same figure on true alpha. Reveal can depth and materials without hiding the nozzle, silhouette or both shoes. This image is for display, not for compositing. Preserve Tape Titan’s reference identity. Preserve the source shape and expression. Add convincing torn tape textures and arrangement, without rough alpha edges.

- `01-characters/g06-tape-titan/ck-s01-g06-tape-titan-boxed-proof.png`
  **Prompt:** Composite the actual ten reviewed layers and packaging passes on the box grid. Keep the face and shoes readable, and fit the accessory into its own bay. Do not redraw the figure or fake a swappable layer. Front-on review proof, no studio background. Preserve Tape Titan’s reference identity. Preserve the source shape and expression. Add convincing torn tape textures and arrangement, without rough alpha edges.

- `01-characters/g06-tape-titan/ck-s01-g06-tape-titan-boxed-hero.png`
  **Prompt:** Render a premium three-quarter retail product photograph of the exact approved carton and figure, with a visible molded tray and accessory bay. Dark clean studio backdrop, restrained plastic reflections, exact nameplate added afterward; not a mint layer. Preserve Tape Titan’s reference identity. Preserve the source shape and expression. Add convincing torn tape textures and arrangement, without rough alpha edges.

- `01-characters/g06-tape-titan/ck-s01-g06-tape-titan-silhouette.png`
  **Prompt:** Derive a solid black alpha silhouette from this character’s approved front render. Preserve all edges, position and proportions; no lighting, interior holes filled by guesswork, glow or movement. Use for thumbnail and fit QA, not as final artwork.

**Ten signature slots**

- `01-characters/g06-tape-titan/signature/ck-s01-g06-tape-titan-head-genesis.png`
  **Prompt:** Reference-matched face shell with layered tape-edge detail and controlled amber enamel. Isolate face shell, eyes and neck rim only, no crown or cap; keep existing eye line, hat seat and collar overlap. Match the approved Tape Titan front and keep all anchors unchanged.

- `01-characters/g06-tape-titan/signature/ck-s01-g06-tape-titan-body-genesis.png`
  **Prompt:** Graphite torso with tactile masking-tape wraps arranged around original seam geometry. Isolate can cylinder and jacket torso only; no sleeves, arms, hands, head or legs; expose the aerosol cylinder and keep the shoulder and hip seams. Match the approved Tape Titan front and keep all anchors unchanged.

- `01-characters/g06-tape-titan/signature/ck-s01-g06-tape-titan-legs-genesis.png`
  **Prompt:** Industrial cargo legs with tape-colored bar tacks. Isolate both legs in one layer, no shoes; keep fixed hip and ankle centers, cuff overlap and stance. Match the approved Tape Titan front and keep all anchors unchanged.

- `01-characters/g06-tape-titan/signature/ck-s01-g06-tape-titan-feet-genesis.png`
  **Prompt:** Black and ochre rubber skate shoes with layered cream sidewall. Isolate render both shoes only in one layer; preserve ankle join, level soles, spacing and footprint; no floor or cast shadow. Match the approved Tape Titan front and keep all anchors unchanged.

- `01-characters/g06-tape-titan/signature/ck-s01-g06-tape-titan-background-packaging-genesis-back.png`
  **Prompt:** Matte charcoal carton with warm foil tape-strip graphics and a circular tray recess. Isolate empty window carton on the mint canvas; export rear card/tray and front frame as aligned passes; keep figure cavity and right-side accessory bay fixed. Match the approved Tape Titan front and keep all anchors unchanged. Render just the back card, rear tray and molded cavity below the figure; no front window, props or character.
- `01-characters/g06-tape-titan/signature/ck-s01-g06-tape-titan-background-packaging-genesis-front.png`
  **Prompt:** Matte charcoal carton with warm foil tape-strip graphics and a circular tray recess. Isolate empty window carton on the mint canvas; export rear card/tray and front frame as aligned passes; keep figure cavity and right-side accessory bay fixed. Match the approved Tape Titan front and keep all anchors unchanged. Render only aligned front frame and restrained clear-window highlights; keep enough aperture transparency for the face, shoes, nameplate and bay.

- `01-characters/g06-tape-titan/signature/ck-s01-g06-tape-titan-accessory-genesis.png`
  **Prompt:** Miniature roll of masking tape with molded cardboard core. Isolate only the object(s) in the right tray bay, no glove or box; fit the published bay mask; leave head and figure unaffected. Match the approved Tape Titan front and keep all anchors unchanged.

- `01-characters/g06-tape-titan/signature/ck-s01-g06-tape-titan-glasses-genesis.png`
  **Prompt:** Warm amber translucent lenses with thick dark temple arms. Isolate eyewear only; preserve bridge and eye-line anchors; no eyes or face; keep the central nozzle visible; reserve front and rear pass when needed. Match the approved Tape Titan front and keep all anchors unchanged.

- `01-characters/g06-tape-titan/signature/ck-s01-g06-tape-titan-hats-genesis.png`
  **Prompt:** Reference-matched top with tape bands and molded aerosol detail only where it does not change the source profile. Isolate cap, crown or headwear only. Match hat seat and nozzle clearance; physically mount any cap/nozzle included with this layer; never duplicate a nozzle from the head. Match the approved Tape Titan front and keep all anchors unchanged.

- `01-characters/g06-tape-titan/signature/ck-s01-g06-tape-titan-hands-genesis.png`
  **Prompt:** Ochre and graphite gloves with tape-inspired grip accents. Isolate two hands only; no sleeves; fixed wrist anchors and consistent relaxed silhouette; no held object in default pose. Match the approved Tape Titan front and keep all anchors unchanged.

- `01-characters/g06-tape-titan/signature/ck-s01-g06-tape-titan-arms-genesis.png`
  **Prompt:** Black sleeves with woven tape patches and neat contrasting cuff seams. Isolate both arms and sleeves only; no hands or jacket torso; same shoulder pitch, elbow clearance and cuff seam. Match the approved Tape Titan front and keep all anchors unchanged.

### G07 · Scrape Kane

**Existing reference:** Scrape Kane Character Turnaround-1.png  
**Identity lock:** Preserve recognizable reference geometry and character posture. Use worn steel and peeled sticker detail rather than noisy damage.

**Views, marketing and assembly**

- `01-characters/g07-scrape-kane/ck-s01-g07-scrape-kane-front.png`
  **Prompt:** Render the neutral straight-on production master. Lock the camera, pose, fit anchors, and visible identity. Both hands and shoes must be visible. Center on the figure anchor in the boxed composition grid. Preserve Scrape Kane’s reference identity. Preserve recognizable reference geometry and character posture. Use worn steel and peeled sticker detail rather than noisy damage.

- `01-characters/g07-scrape-kane/ck-s01-g07-scrape-kane-left.png`
  **Prompt:** Rotate exactly 90 degrees to the character’s left from the same model, with the same stance, ortho scale and sole baseline. Show head/cap depth, shoe shape and jacket thickness. No mirrored right-view artwork. Preserve Scrape Kane’s reference identity. Preserve recognizable reference geometry and character posture. Use worn steel and peeled sticker detail rather than noisy damage.

- `01-characters/g07-scrape-kane/ck-s01-g07-scrape-kane-right.png`
  **Prompt:** Rotate exactly 90 degrees to the character’s right. Preserve real asymmetric patches, drips, closures and props rather than mirroring the left view. Preserve Scrape Kane’s reference identity. Preserve recognizable reference geometry and character posture. Use worn steel and peeled sticker detail rather than noisy damage.

- `01-characters/g07-scrape-kane/ck-s01-g07-scrape-kane-back.png`
  **Prompt:** Rotate exactly 180 degrees. Keep the same pose and centered alignment; preserve rear seams, heel details, jacket logo placement and can rim height. Preserve Scrape Kane’s reference identity. Preserve recognizable reference geometry and character posture. Use worn steel and peeled sticker detail rather than noisy damage.

- `01-characters/g07-scrape-kane/ck-s01-g07-scrape-kane-hero-3q.png`
  **Prompt:** Render a separate three-quarter studio hero shot of the same figure on true alpha. Reveal can depth and materials without hiding the nozzle, silhouette or both shoes. This image is for display, not for compositing. Preserve Scrape Kane’s reference identity. Preserve recognizable reference geometry and character posture. Use worn steel and peeled sticker detail rather than noisy damage.

- `01-characters/g07-scrape-kane/ck-s01-g07-scrape-kane-boxed-proof.png`
  **Prompt:** Composite the actual ten reviewed layers and packaging passes on the box grid. Keep the face and shoes readable, and fit the accessory into its own bay. Do not redraw the figure or fake a swappable layer. Front-on review proof, no studio background. Preserve Scrape Kane’s reference identity. Preserve recognizable reference geometry and character posture. Use worn steel and peeled sticker detail rather than noisy damage.

- `01-characters/g07-scrape-kane/ck-s01-g07-scrape-kane-boxed-hero.png`
  **Prompt:** Render a premium three-quarter retail product photograph of the exact approved carton and figure, with a visible molded tray and accessory bay. Dark clean studio backdrop, restrained plastic reflections, exact nameplate added afterward; not a mint layer. Preserve Scrape Kane’s reference identity. Preserve recognizable reference geometry and character posture. Use worn steel and peeled sticker detail rather than noisy damage.

- `01-characters/g07-scrape-kane/ck-s01-g07-scrape-kane-silhouette.png`
  **Prompt:** Derive a solid black alpha silhouette from this character’s approved front render. Preserve all edges, position and proportions; no lighting, interior holes filled by guesswork, glow or movement. Use for thumbnail and fit QA, not as final artwork.

**Ten signature slots**

- `01-characters/g07-scrape-kane/signature/ck-s01-g07-scrape-kane-head-genesis.png`
  **Prompt:** Original face shape with worn brushed steel and clean molded expression. Isolate face shell, eyes and neck rim only, no crown or cap; keep existing eye line, hat seat and collar overlap. Match the approved Scrape Kane front and keep all anchors unchanged.

- `01-characters/g07-scrape-kane/signature/ck-s01-g07-scrape-kane-body-genesis.png`
  **Prompt:** Aged graphite torso with selectively peeled graffiti sticker labels. Isolate can cylinder and jacket torso only; no sleeves, arms, hands, head or legs; expose the aerosol cylinder and keep the shoulder and hip seams. Match the approved Scrape Kane front and keep all anchors unchanged.

- `01-characters/g07-scrape-kane/signature/ck-s01-g07-scrape-kane-legs-genesis.png`
  **Prompt:** Dark work pants with muted rust-colored panel stitching. Isolate both legs in one layer, no shoes; keep fixed hip and ankle centers, cuff overlap and stance. Match the approved Scrape Kane front and keep all anchors unchanged.

- `01-characters/g07-scrape-kane/signature/ck-s01-g07-scrape-kane-feet-genesis.png`
  **Prompt:** Scuffed charcoal skate shoes, molded cream sole and warm hardware. Isolate render both shoes only in one layer; preserve ankle join, level soles, spacing and footprint; no floor or cast shadow. Match the approved Scrape Kane front and keep all anchors unchanged.

- `01-characters/g07-scrape-kane/signature/ck-s01-g07-scrape-kane-background-packaging-genesis-back.png`
  **Prompt:** Concrete-gray retailer carton with dark stencil tags and a narrow scraper-shaped bay. Isolate empty window carton on the mint canvas; export rear card/tray and front frame as aligned passes; keep figure cavity and right-side accessory bay fixed. Match the approved Scrape Kane front and keep all anchors unchanged. Render just the back card, rear tray and molded cavity below the figure; no front window, props or character.
- `01-characters/g07-scrape-kane/signature/ck-s01-g07-scrape-kane-background-packaging-genesis-front.png`
  **Prompt:** Concrete-gray retailer carton with dark stencil tags and a narrow scraper-shaped bay. Isolate empty window carton on the mint canvas; export rear card/tray and front frame as aligned passes; keep figure cavity and right-side accessory bay fixed. Match the approved Scrape Kane front and keep all anchors unchanged. Render only aligned front frame and restrained clear-window highlights; keep enough aperture transparency for the face, shoes, nameplate and bay.

- `01-characters/g07-scrape-kane/signature/ck-s01-g07-scrape-kane-accessory-genesis.png`
  **Prompt:** Mini paint scraper art tool with handle recessed into tray, plus sticker sample. Isolate only the object(s) in the right tray bay, no glove or box; fit the published bay mask; leave head and figure unaffected. Match the approved Scrape Kane front and keep all anchors unchanged.

- `01-characters/g07-scrape-kane/signature/ck-s01-g07-scrape-kane-glasses-genesis.png`
  **Prompt:** Lightly tinted copper frames with restrained scuffing. Isolate eyewear only; preserve bridge and eye-line anchors; no eyes or face; keep the central nozzle visible; reserve front and rear pass when needed. Match the approved Scrape Kane front and keep all anchors unchanged.

- `01-characters/g07-scrape-kane/signature/ck-s01-g07-scrape-kane-hats-genesis.png`
  **Prompt:** Source-matched headwear in gunmetal and copper; preserve head contour. Isolate cap, crown or headwear only. Match hat seat and nozzle clearance; physically mount any cap/nozzle included with this layer; never duplicate a nozzle from the head. Match the approved Scrape Kane front and keep all anchors unchanged.

- `01-characters/g07-scrape-kane/signature/ck-s01-g07-scrape-kane-hands-genesis.png`
  **Prompt:** Graphite work gloves with textured rubber pads in warm gray. Isolate two hands only; no sleeves; fixed wrist anchors and consistent relaxed silhouette; no held object in default pose. Match the approved Scrape Kane front and keep all anchors unchanged.

- `01-characters/g07-scrape-kane/signature/ck-s01-g07-scrape-kane-arms-genesis.png`
  **Prompt:** Heavy canvas sleeves with slightly worn paint-work patches. Isolate both arms and sleeves only; no hands or jacket torso; same shoulder pitch, elbow clearance and cuff seam. Match the approved Scrape Kane front and keep all anchors unchanged.

## 6. Collection graphics | one prompt per required asset

Use final 3D renders or review-grade proofs as source layers, not newly invented stand-ins. If anything is a concept, label it `CONCEPT` or `DRAFT`. Use exact typography in a layout editor, not in a generative background. Use only references and branding belonging to Concrete Kingz.

### `04-collection-graphics/ck-s01-genesis-lockup.png` · 2400 × 1200 RGBA
**Prompt:** Adapt the existing `Concrete Kingz Graffiti Crown Logo.png` into a clean dimensional logo lockup. Raised gold crown silhouette, charcoal body, lime rim accent and restrained hot pink overspray only inside the logo edge; add exact text “CONCRETE KINGZ” and “S01 / GENESIS SET” in the layout editor. True alpha, no floor. Preserve source lettering/identity.

### `04-collection-graphics/ck-s01-genesis-seven-lineup.png` · 3200 × 1800 RGB
**Prompt:** Place seven approved front or 3Q renders side by side on one level baseline in roster ID order, with subtle concrete studio backdrop and consistent light intensity. Separate silhouettes with safe margins; labels must match working roster and art. Use a large clean title “CONCRETE KINGZ / S01 GENESIS SET.” Don’t clone a face or use an invented eighth figure. Label any unfinished figures explicitly or leave marked placeholders.

### `04-collection-graphics/ck-s01-genesis-trait-rarity-board.png` · 3200 × 3600 RGB
**Prompt:** Art-direct a premium product-catalog matrix: the ten trait rows in this file, four retail rarity columns and one Genesis signature column. Show a clean thumbnail of the actual isolated 3D render for every completed cell. Use accurate filenames or trait names, the draft per-slot percentages 70 / 22 / 7 / 1, and a separate badge “7 proposed 1/1s, outside ordinary rolls” for Genesis. Show representative approved signature crops; mark unmade cells “Pending.” Include one empty box thumbnail for Background Packaging, not a wall background. Use charcoal panels, soft studio shadow behind thumbnails, acid lime accents, and large typography. Do not make up minted percentages or treat the chart as a launch announcement.

### `04-collection-graphics/ck-s01-genesis-production-roadmap.png` · 2560 × 1920 RGB
**Prompt:** Produce a dark premium collector-packaging-inspired milestone board with 3D accent props and precise editable labels. In order: 01 Roster lock; 02 King Aerosol box & fit; 03 Ten-slot regular variants; 04 Seven signature builds; 05 Compatibility & rarity dry run; 06 Final art & metadata; 07 Testnet; 08 Launch approval; 09 Post-launch checks. Highlight what’s completed only when verified. Keep this a production sequence, not a promised release calendar. Use the existing `Genesis-Production-v01/02-Traits-and-Rarity/Concrete-Kingz-Genesis-Roadmap.md` as the content source.

### `04-collection-graphics/ck-s01-genesis-hero-banner.png` · 2800 × 1000 RGB
**Prompt:** Build a widescreen streetwear-catalog hero using the approved King Aerosol boxed render at the right, with dark concrete and one clean painted lime streak behind it. Keep the left half clear for exact title and release copy; no dates, prices, wallet calls or claims. Keep crown and sneaker details inside the central crop.

### `04-collection-graphics/ck-s01-genesis-reveal-card.png` · 1080 × 1350 RGB
**Prompt:** Create a vertical collector reveal with the approved King Aerosol retail box as the hero, black backdrop, foil accent and a small close-up inset on the spray nozzle. Use exact “KING AEROSOL” and “GENESIS SET” labels with easy mobile readability; no public 1/1, mint date or price claims until confirmed.

## 7. Rarity and reconciliation

| Tier | Draft weighting | Visual bar |
|---|---:|---|
| Common | 70% of eligible ordinary uses for that slot | Premium base materials, clean finish and one strong accent. |
| Rare | 22% | Upgraded material, patch, custom cap or foil detail. |
| Ultra Rare | 7% | Specialty coatings, stronger graffiti detail, distinct accessory/tray. |
| Legendary | 1% | Coordinated premium hardware and finish, collector-level paint and packaging. |
| Genesis | Seven proposed 1/1s, no per-slot weight | Seven fixed character recipes; exclusive box treatment and identity. |

These targets apply to **each ordinary trait slot**, not to the overall rarity or price of a finished NFT. If final supply is N (including the seven), the Genesis share is `7/N × 100%`, and one specific 1-of-1 is `1/N × 100%`. For example only, if N = 1,000 the shares are 0.7% and 0.1%. They’re random-mint odds only when assignment is uniform over the applicable unrevealed pool with all seven eligible and no reservations. Lock total supply and distribution separately. Convert target per-slot percentages to integer counts for the N−7 ordinary pieces, then audit achieved counts after incompatible combinations are excluded. Do not recycle the seven signature recipes into the regular pool.

### Final acceptance / graphics checklist

- [ ] **Audit the pilot:** the first King Aerosol approved front, transparent edges, exact placement against the guide. Reuse the same box/figure grid on every alpha layer in that fit family.
- [ ] **Test at least three combinations:** the all-Common proof, mixed proof, and the full signature King Aerosol proof. In the mixed proof change hats, glasses and accessories in sequence; re-check wrists, nozzle clearance and feet after each swap.
- [ ] **Do an edge pass:** inspect against black, white and mid-grey at 100% and at 256 px thumbnail size. Check for halos, floating fragments, gaps at joins, duplicated skirts/cuffs and awkward overlaps. Confirm all image boundaries, dimensions, alpha and original source files before marking pass.
- [ ] **Confirm the box works:** face and shoe visibility, readable nameplate, real window transparency, accessory in its own cavity and hand pose unchanged. Recheck the tallest hat and widest glasses, including separate Stencil Sage fit.
- [ ] **Check the art direction:** no flat/cartoon vector placeholders in final deliverables; every finished piece reads as molded and painted in 3D. Test premium vs common side-by-side at thumbnail size.
- [ ] **Populate the manifests:** record slot, variant ID, tier, actual file(s), fit family, z-order, exclusion tags, source, revision and QA result. Keep distinct recipe IDs and art hashes; confirm displayed images and metadata describe the same traits.
- [ ] **Verify references and outputs:** no missing file, unreadable PNG, wrong extension, duplicate recipe or unfinished placeholder in the approved folder. Keep the transparent components, composite PNG and metadata together. Reserve testnet/production actions for a separate step.

**Scope count:** 40 ordinary variants, 70 Genesis signature trait definitions, 56 character view/proof outputs, five guide/integration graphics, and six collection graphics. Background Packaging has two render passes; its split adds 11 files across the regular and Genesis sets. Optional rear wearables and editable source files are additional. Start with one proof, not a full batch.
