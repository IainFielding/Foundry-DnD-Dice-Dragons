/**
 * What moves on the dragons' dice, by set: each kind's own scales, with the breath or the home it's known for moving over them.
 * index.mjs says how they're written.
 */
export const DRAGONS = {
  /* ---- Chromatic ---- */
  blackdragon: /* glsl */`
    // Narrow, wet, black scales, with acid trickling down between them
    vec2 cell;
    float far = dndScales((spot + (side.xy * 70.0)) / vec2(5.5, 10.0), cell);
    vec3 own = dndHash(vec3(cell, 5.0));
    float acid = smoothstep(0.58, 0.76, dndCloud(vec3(spot.x / 11.0, (spot.y / 38.0) + (time * 0.16), side.x * 9.0)).x);
    float gap = smoothstep(0.62, 0.95, far);
    paint = mix(#302e3a, #08070c, smoothstep(0.0, 0.75, far) + ((own.x - 0.5) * 0.3));
    paint = mix(paint, #040306, gap);
    paint = mix(paint, #a4f020, acid * gap);
    paint = mix(paint, #2c3c14, acid * (1.0 - gap) * 0.3);
    shine = #90e818 * acid * gap * 0.30;`,
  bluedragon: /* glsl */`
    // Broad blue scales, with lightning crawling along the gaps between them
    vec2 cell;
    float far = dndScales((spot + (side.xy * 70.0)) / vec2(9.5, 8.0), cell);
    vec3 own = dndHash(vec3(cell, 5.0));
    float field = dndCloud(vec3(spot / 26.0, (time * 0.16) + (side.x * 9.0))).x;
    float near = 1.0 - smoothstep(0.0, 0.11, abs(field - 0.5));
    float gap = smoothstep(0.76, 0.97, far);
    paint = mix(#3c84e0, #0c2c84, smoothstep(0.1, 0.95, far) + ((own.x - 0.5) * 0.35));
    paint = mix(paint, #040c30, gap);
    paint = mix(paint, #dcf4ff, near * gap);
    paint = mix(paint, #58b0ff, near * (1.0 - gap) * 0.45);
    shine = #70c0ff * near * mix(0.10, 0.60, gap);`,
  greendragon: /* glsl */`
    // Scales like pointed leaves, with poisonous gas drifting over them
    vec2 cell, at = (spot + (side.xy * 70.0)) / vec2(7.5, 11.0);
    at.y -= abs(fract(at.x + 0.5) - 0.5) * 0.55;
    float far = dndScales(at, cell);
    vec3 own = dndHash(vec3(cell, 5.0));
    paint = mix(#58a83c, #145020, smoothstep(0.1, 0.95, far) + ((own.x - 0.5) * 0.45));
    paint = mix(paint, #04200c, smoothstep(0.80, 1.0, far));
    float gas = smoothstep(0.48, 0.86, dndCloud(vec3((spot / 30.0) - vec2(time * 0.10, time * 0.05), (time * 0.06) + (side.x * 9.0))).x);
    paint = mix(paint, #a4c03c, gas * 0.50);
    shine = #a0c830 * gas * 0.07;`,
  reddragon: /* glsl */`
    // Great heavy scales, with the fire inside it showing between them as it breathes
    vec2 cell;
    float far = dndScales((spot + (side.xy * 70.0)) / vec2(10.0, 12.0), cell);
    vec3 own = dndHash(vec3(cell, 5.0));
    float breath = 0.65 + (0.35 * sin((time * 1.0) + (side.x * 6.0)));
    float fire = smoothstep(0.30, 0.70, dndCloud(vec3((spot / 22.0) - vec2(0.0, time * 0.35), side.y * 9.0)).x) * breath;
    float gap = smoothstep(0.76, 0.98, far);
    paint = mix(#d83018, #6c0808, smoothstep(0.1, 0.9, far) + ((own.x - 0.5) * 0.35));
    paint = mix(paint, #240202, gap);
    paint = mix(paint, mix(#ff6810, #ffd860, fire), fire * gap);
    shine = #ff7018 * fire * mix(0.06, 0.70, gap);
    glow = #ff6010 * fire * gap * 0.40;`,
  whitedragon: /* glsl */`
    // Small, jagged, icy scales, with frost that spreads over them and draws back
    vec2 cell, at = (spot + (side.xy * 70.0)) / vec2(6.0, 7.0);
    at.y -= abs(fract(at.x + 0.5) - 0.5) * 0.8;
    float far = dndScales(at, cell);
    vec3 own = dndHash(vec3(cell, 5.0));
    paint = mix(#f0f8fc, #90bcd4, smoothstep(0.2, 0.95, far) + ((own.x - 0.5) * 0.45));
    paint = mix(paint, #487c9c, smoothstep(0.80, 1.0, far));
    float cold = dndCloud(vec3(spot / 20.0, side.x * 9.0)).x + (0.13 * sin((time * 0.7) + (side.y * 6.0)));
    float frost = smoothstep(0.50, 0.62, cold), front = 1.0 - smoothstep(0.0, 0.07, abs(cold - 0.53));
    paint = mix(paint, #ffffff, frost * 0.72);
    paint = mix(paint, #50b8f0, front * 0.55);
    shine = #a0e0ff * front * 0.10;`,

  /* ---- Metallic ---- */
  brassdragon: /* glsl */`
    // Sun-warmed brass, with ripples of desert sand blowing across it
    vec2 cell;
    float far = dndScales((spot + (side.xy * 70.0)) / vec2(8.5, 6.5), cell);
    vec3 own = dndHash(vec3(cell, 5.0));
    paint = mix(#e0b468, #8c5420, smoothstep(0.1, 0.95, far) + ((own.x - 0.5) * 0.35));
    paint = mix(paint, #402008, smoothstep(0.80, 1.0, far));
    vec3 wind = dndCloud(vec3((spot / vec2(48.0, 20.0)) - vec2(time * 0.28, 0.0), side.x * 9.0));
    float ripple = 0.5 + (0.5 * sin((spot.y * 0.40) + (spot.x * 0.08) + (wind.y * 3.5) - (time * 0.9)));
    float sand = smoothstep(0.44, 0.66, wind.x);
    paint = mix(paint, mix(#d8a860, #f4dca4, ripple), sand * 0.55);
    shine = #ffc870 * sand * ripple * 0.06;`,
  bronzedragon: /* glsl */`
    // Dark bronze under the sea, with sunlight rippling over it through the water
    vec2 cell;
    float far = dndScales((spot + (side.xy * 70.0)) / vec2(8.0, 9.0), cell);
    vec3 own = dndHash(vec3(cell, 5.0));
    paint = mix(#a8682c, #50280c, smoothstep(0.1, 0.95, far) + ((own.x - 0.5) * 0.35));
    paint = mix(paint, #0c3c40, smoothstep(0.76, 1.0, far));
    vec3 wave = dndNoise(vec3(spot / 21.0, (time * 0.30) + (side.x * 9.0)));
    vec2 bent = (spot / 15.0) + (wave.xy * 1.9);
    float light = 1.0 - abs(sin(bent.x + (time * 0.25)) * cos(bent.y - (time * 0.2)));
    light = pow(light, 8.0);
    paint = mix(paint, #18707c, 0.10);
    paint = mix(paint, #80f0e0, light * 0.50);
    shine = #40d0c8 * light * 0.14;`,
  copperdragon: /* glsl */`
    // Bright copper going green at the edges, with a polished gleam that wanders over it
    vec2 cell;
    float far = dndScales((spot + (side.xy * 70.0)) / vec2(8.0, 8.0), cell);
    vec3 own = dndHash(vec3(cell, 5.0));
    float old = smoothstep(0.40, 0.66, dndCloud(vec3((spot + (side.yz * 60.0)) / 24.0, 3.0)).x);
    paint = mix(#f08850, #98401c, smoothstep(0.1, 0.95, far) + ((own.x - 0.5) * 0.30));
    paint = mix(paint, #48b098, smoothstep(mix(0.85, 0.35, old), 1.0, far) * mix(0.35, 0.95, old));
    paint = mix(paint, #381004, smoothstep(0.90, 1.0, far));
    vec2 to = spot - (vec2(sin((time * 0.6) + (side.x * 6.0)), cos((time * 0.43) + (side.y * 6.0))) * dndReach * 0.7);
    float gleam = exp(-dot(to, to) / 420.0) * (1.0 - smoothstep(0.4, 0.9, far));
    paint = mix(paint, #ffe4c4, gleam * 0.85);
    shine = #ff9860 * gleam * 0.22;`,
  golddragon: /* glsl */`
    // Overlapping golden scales, with light running down them as it breathes
    vec2 cell;
    float far = dndScales((spot + (side.xy * 70.0)) / vec2(6.5, 9.0), cell);
    vec3 own = dndHash(vec3(cell, 5.0));
    float sweep = pow(0.5 + (0.5 * sin((spot.y * 0.055) + (spot.x * 0.02) + (own.y * 0.7) + (time * 1.1) + (side.x * 6.0))), 5.0);
    paint = mix(#f2c14a, #a8600e, smoothstep(0.1, 0.95, far) + ((own.x - 0.5) * 0.35));
    paint = mix(paint, #3c1804, smoothstep(0.80, 1.0, far));
    paint = mix(paint, #fff0b0, sweep * (1.0 - smoothstep(0.3, 0.9, far)) * 0.8);
    shine = #ffb030 * sweep * (1.0 - far) * 0.35;`,
  silverdragon: /* glsl */`
    // Scales polished like mirrors, with the clouds it lives among passing in them
    vec2 cell;
    float far = dndScales((spot + (side.xy * 70.0)) / vec2(7.0, 11.0), cell);
    vec3 own = dndHash(vec3(cell, 5.0));
    // Each scale is tilted its own way, so it shows its own part of the sky
    vec2 seen = (spot / 34.0) + ((own.xy - 0.5) * 0.55) - vec2(time * 0.16, 0.0);
    float cloud = smoothstep(0.26, 0.74, dndCloud(vec3(seen, side.x * 9.0)).x);
    paint = mix(#7c8898, #f6f9ff, cloud);
    paint *= mix(1.08, 0.62, smoothstep(0.2, 0.95, far));
    paint = mix(paint, #18202c, smoothstep(0.82, 1.0, far));
    shine = #c0d8ff * cloud * (1.0 - far) * 0.12;`,

  /* ---- Gem, from Fizban's Treasury of Dragons. Their scales are cut as their gems would be ---- */
  amethystdragon: /* glsl */`
    // Six-sided crystals that shine from inside, with waves of gravity bending the light as they pass
    vec2 p = spot + (side.xy * 70.0), cell;
    float wave = sin((dot(spot, vec2(0.05, 0.035)) + (side.x * 6.0)) - (time * 0.8));
    p += vec2(0.8, 0.6) * wave * 2.2;
    float far = dndHexes(p / 15.0, cell);
    vec2 to = (p / 15.0) - ((cell.x > 28.0 ? cell - 56.5 : cell) * vec2(1.0, 1.7320508));
    vec3 own = dndHash(vec3(cell, 5.0));
    // Six faces round a flat top
    float turn = (floor((atan(to.y, to.x) / 1.0472) + 0.5) * 1.0472) - (time * 0.35) + (own.x * 2.0);
    float light = far > 0.24 ? 0.55 + (0.25 * own.y) : 0.5 + (0.5 * cos(turn));
    float inner = smoothstep(0.35, 1.0, wave);
    paint = mix(#3c0c74, #b464ec, light);
    paint = mix(paint, #e8b8ff, inner * (0.25 + (0.35 * light)));
    paint = mix(paint, #1c0440, smoothstep(0.05, 0.01, far));
    paint = mix(paint, #d8a0ff, smoothstep(0.025, 0.0, abs(far - 0.24)) * 0.55);
    shine = #a040f0 * (0.05 + (inner * light * 0.28));`,
  crystaldragon: /* glsl */`
    // Shards of clear crystal, with the northern lights it watches passing through them
    vec3 own;
    float edge = dndTiles(dndTurn(spot + (side.xy * 70.0), 0.35) / vec2(9.0, 17.0), own);
    float light = 0.5 + (0.5 * cos((own.x * 6.2832) + (dot(spot, own.yz - 0.5) * 0.10) - (time * 0.45)));
    paint = mix(#a4bcd4, #ffffff, light);
    vec3 sky = dndCloud(vec3((spot / 46.0) + ((own.xy - 0.5) * 0.35) + vec2(time * 0.07, 0.0), (time * 0.05) + (side.x * 9.0)));
    vec3 tone = mix(#50e8b8, #b890ff, smoothstep(0.35, 0.65, sky.y));
    float aurora = smoothstep(0.40, 0.68, sky.x);
    paint = mix(paint, tone, aurora * 0.50);
    paint = mix(paint, #6884a8, smoothstep(0.050, 0.012, edge) * 0.8);
    paint = mix(paint, #ffffff, smoothstep(0.045, 0.0, abs(edge - 0.10)) * 0.6);
    shine = tone * aurora * 0.08;`,
  emeralddragon: /* glsl */`
    // Long ridged scales cut from deep green glass, with a slow light that sinks into one after another
    vec2 p = (spot + (side.xy * 70.0)) / vec2(10.5, 15.5), cell;
    p.y -= abs(fract(p.x + 0.5) - 0.5) * 0.50;
    float far = dndScales(p, cell);
    vec3 own = dndHash(vec3(cell, 5.0));
    float across = p.x - cell.x, ridge = abs(across);
    // Two long faces either side of the ridge, and a narrow one cut round the rim
    float sway = 0.5 + (0.22 * sin((time * 0.5) + (own.x * 6.2832)));
    float light = across < 0.0 ? sway + 0.18 : 0.62 - sway;
    light = far > 0.76 ? 0.30 + (light * 0.35) : light;
    float lit = pow(0.5 + (0.5 * sin((dot(spot, vec2(0.040, 0.055)) + (side.x * 6.0) + (own.y * 1.6)) - (time * 0.9))), 4.0);
    vec3 deep = dndNoise(vec3(spot / 9.0, side.y * 9.0) + (dndInto * 1.5));
    paint = mix(#00241c, #0c8c5c, clamp(light + ((deep.x - 0.5) * 0.35), 0.0, 1.0));
    paint = mix(paint, #38f0a4, lit * (1.0 - smoothstep(0.35, 0.95, far)) * 0.70);
    paint = mix(paint, #a8ffd8, smoothstep(0.07, 0.0, ridge) * smoothstep(0.75, 0.55, far) * (0.35 + (0.45 * lit)));
    paint = mix(paint, #58d8a4, smoothstep(0.045, 0.0, abs(far - 0.76)) * 0.40);
    paint = mix(paint, #00140e, smoothstep(0.86, 0.98, far));
    shine = #10d080 * lit * (1.0 - far) * 0.30;`,
  sapphiredragon: /* glsl */`
    // Diamond-shaped blue scales, that shiver as its thunder rolls through them
    vec2 p = spot + (side.xy * 70.0);
    float roll = sin((dot(spot, vec2(0.045, -0.06)) + (side.x * 6.0)) - (time * 1.1));
    float thunder = smoothstep(0.55, 1.0, roll);
    p.y += thunder * sin((p.x * 0.9) + (time * 5.0)) * 0.7;
    vec2 grid = vec2((p.x / 13.0) + (p.y / 20.0), (p.x / 13.0) - (p.y / 20.0)), to = fract(grid) - 0.5;
    vec3 own = dndHash(vec3(floor(grid), 5.0));
    float edge = 0.5 - max(abs(to.x), abs(to.y));
    float turn = abs(to.x) > abs(to.y) ? (to.x > 0.0 ? 0.0 : 3.1416) : (to.y > 0.0 ? 1.5708 : 4.7124);
    float light = edge > 0.24 ? 0.40 + (0.35 * own.y) : 0.5 + (0.5 * cos(turn - 0.8 + ((own.x - 0.5) * 1.6) + (sin(time * 0.5) * 0.6)));
    paint = mix(#06125c, #3868f0, light);
    paint = mix(paint, #c4dcff, thunder * (0.20 + (0.45 * light)));
    paint = mix(paint, #020830, smoothstep(0.07, 0.02, edge));
    paint = mix(paint, #90b4ff, smoothstep(0.025, 0.0, abs(edge - 0.24)) * 0.55);
    shine = #4080ff * thunder * light * 0.25;`,
  topazdragon: /* glsl */`
    // Round-cut topaz scales, that sparkle in turn as it basks in the sun
    vec2 p = (spot + (side.xy * 70.0)) / vec2(10.0, 11.0), cell;
    float far = dndScales(p, cell);
    vec2 to = p - vec2(cell.x, cell.y * 0.5);
    vec3 own = dndHash(vec3(cell, 5.0));
    float turn = floor((atan(to.y, to.x) / 0.7854) + 0.5) * 0.7854;
    float light = far < 0.38 ? 0.62 + (0.2 * own.y) : 0.5 + (0.5 * cos(turn - 1.2 + ((own.x - 0.5) * 2.0) + (time * 0.4)));
    paint = mix(#c05c04, #ffc430, light);
    paint = mix(paint, #fff0a0, smoothstep(0.045, 0.0, abs(far - 0.38)) * 0.55);
    paint = mix(paint, #6c2800, smoothstep(0.84, 0.98, far));
    float sun = pow(0.5 + (0.5 * sin((time * 0.8) + (own.z * 6.2832))), 8.0);
    vec2 star = abs(to - vec2(-0.12, 0.10));
    float sparkle = sun * clamp(1.0 - ((sqrt(star.x) + sqrt(star.y)) * 1.15), 0.0, 1.0) * 2.0;
    paint = mix(paint, #fffce8, clamp(sparkle + (sun * light * 0.25), 0.0, 1.0));
    shine = #ffd860 * clamp(sparkle, 0.0, 1.0) * 0.35;`
};
