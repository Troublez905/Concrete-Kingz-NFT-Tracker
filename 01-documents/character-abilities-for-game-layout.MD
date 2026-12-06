# Dopeboys-Street Shooter - Genesis Ability Layout
Design specification only. No Unity/Godot gameplay implementation or wallet entitlement is claimed.
All nine characters are intended to be playable. Each has three rarity variants with distinct tactical behavior. In ranked play normalize numerical power and offer equivalent ability choices through gameplay; rarity principally changes presentation and sidegrades. PvE enhancements require separate tuning.
## Six metadata fields
health (HP), move_speed (meters/second), paint_capacity (shots), reload_seconds, ability_cooldown_seconds, ability_duration_seconds. Values remain null until measured against the actual game controller. Include balance_version and ability_variant_id outside those six fields. Never derive movement or damage directly from NFT price or scarcity.
## Character matrix
### G01 - King Aerosol: Pressure Verse
- Rare: A short paint cone marks a lane.
- Ultra Rare: A narrower longer cone trades width for reach.
- Legendary: A two-beat pulse trades immediate coverage for delayed lane control.
- Presentation: Cypher King / Dubplate Regent / Wildstyle Sovereign.
- Counterplay: visible windup and painted effect boundary; opponent can leave the area. No unavoidable damage or invisible permanent effects.
- Validation: compare total affected area, uptime and opponent response time across variants before assigning cooldowns.

### G02 - Cap Crusher: Cap Break
- Rare: Short knockback burst.
- Ultra Rare: Directional burst trades radius for distance.
- Legendary: Delayed ring burst gives warning and broader space control.
- Presentation: Pressure Pro / Bassline Breaker / Sound-System Sovereign.
- Counterplay: visible windup and painted effect boundary; opponent can leave the area. No unavoidable damage or invisible permanent effects.
- Validation: compare total affected area, uptime and opponent response time across variants before assigning cooldowns.

### G03 - Paint Phantom: Ghost Line
- Rare: Brief sprint leaves visible paint trail.
- Ultra Rare: Shorter sprint gains one sharp direction change.
- Legendary: A decoy trail trades sprint duration for misdirection.
- Presentation: Ink Runner / Ghostwriter Deluxe / Midnight Masterpiece.
- Counterplay: visible windup and painted effect boundary; opponent can leave the area. No unavoidable damage or invisible permanent effects.
- Validation: compare total affected area, uptime and opponent response time across variants before assigning cooldowns.

### G04 - Drip Dame: Drip Step
- Rare: Place a small slowing puddle.
- Ultra Rare: Long thin puddle trades width for route control.
- Legendary: Two smaller puddles split total coverage.
- Presentation: Drip Poet / Liquid Mixtape / Chrome Drip Empress.
- Counterplay: visible windup and painted effect boundary; opponent can leave the area. No unavoidable damage or invisible permanent effects.
- Validation: compare total affected area, uptime and opponent response time across variants before assigning cooldowns.

### G05 - Stencil Sage: Frame Up
- Rare: Deploy a brief directional shield.
- Ultra Rare: Narrower shield moves slowly forward.
- Legendary: Two half-size panels trade coverage for angle control.
- Presentation: Stencil Scholar / Negative Space / Museum After Midnight.
- Counterplay: visible windup and painted effect boundary; opponent can leave the area. No unavoidable damage or invisible permanent effects.
- Validation: compare total affected area, uptime and opponent response time across variants before assigning cooldowns.

### G06 - Tape Titan: Tape Line
- Rare: Lay a temporary crossing-slow line.
- Ultra Rare: Shorter line can bend once.
- Legendary: Two short parallel lines share the same total slow budget.
- Presentation: Tape Runner / Breakbeat Binder / Master Reel Titan.
- Counterplay: visible windup and painted effect boundary; opponent can leave the area. No unavoidable damage or invisible permanent effects.
- Validation: compare total affected area, uptime and opponent response time across variants before assigning cooldowns.

### G07 - Scrape Kane: Clean Slate
- Rare: Clear a small enemy paint patch.
- Ultra Rare: Narrow strip clears farther.
- Legendary: Two sequential small clears reveal an escape route.
- Presentation: Scrape Worker / Paste-Up Architect / Palimpsest King.
- Counterplay: visible windup and painted effect boundary; opponent can leave the area. No unavoidable damage or invisible permanent effects.
- Validation: compare total affected area, uptime and opponent response time across variants before assigning cooldowns.

### G08 - Brush Baron: Broad Stroke
- Rare: Sweep a short arc of paint.
- Ultra Rare: Thin arc reaches farther.
- Legendary: Two opposing arcs share total area.
- Presentation: Brush Writer / Mural Virtuoso / Bristle Crown Maestro.
- Counterplay: visible windup and painted effect boundary; opponent can leave the area. No unavoidable damage or invisible permanent effects.
- Validation: compare total affected area, uptime and opponent response time across variants before assigning cooldowns.

### G09 - Mix Masta: Mix Drop
- Rare: Place a short-lived ally reload zone.
- Ultra Rare: Smaller zone also signals incoming foes without damage.
- Legendary: Two half-duration zones enable team repositioning.
- Presentation: Crate Digger / Sample Alchemist / Block Party Oracle.
- Counterplay: visible windup and painted effect boundary; opponent can leave the area. No unavoidable damage or invisible permanent effects.
- Validation: compare total affected area, uptime and opponent response time across variants before assigning cooldowns.
## Implementation contract
Character definition references character ID and three ability variant IDs. Resolve loadout server-side where multiplayer authority exists; never trust client-owned metadata for combat values. Store game balance independently from immutable collectible traits.
Ability lifecycle: ready -> telegraph -> active -> recovery -> cooldown. Death, disconnect and match reset must clear temporary effects. Only one active placement per player unless the variant explicitly divides its effect budget.
Test each of 27 variants for input activation, cooldown enforcement, collision/line of sight, respawn cleanup, teammate/enemy filtering, network reconciliation and readability with color-vision differences. Test locked or unknown character IDs and a fallback starter character. Record measured outcomes before labeling gameplay complete.

