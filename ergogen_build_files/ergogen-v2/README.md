# pseudo-kb v2

## What changed vs v1

v1 was a single reversible PCB design: one set of Gerbers, built twice, with
solder jumpers you'd bridge differently depending on which hand you were
assembling. Those jumpers turned out to be too fragile to hand-solder
reliably (tiny pads, easy to bridge the wrong neighbor).

v2 drops jumpers entirely. It's now **two separate, single-sided,
non-reversible PCB designs** (left + right), generated from one shared
ergogen config so the key layout can't drift out of sync between halves.
Nothing to bridge, nothing to short.

It also adds two more things from a follow-up conversation about a v2 board:

- **Same MCU footprint/pin map works for both a wireless build (nice!nano v2,
  ZMK) and a wired build** (any Pro Micro-pinout RP2040 board — Pro Micro
  RP2040, KB2040, Elite-Pi — QMK/Vial). `ceoloide/mcu_nice_nano` is explicitly
  documented as working for "the nice!nano (or any pro-micro compatible
  controller)", so one footprint, one pin map, two possible builds.
- **Two display footprints on the same board**: nice!view (SPI) for the
  wireless/ZMK build, and an SSD1306 OLED (I2C) for the wired/QMK build. They
  sit in the same general spot (next to the MCU) and only one gets populated
  per build — the other footprint's pads just stay empty. The OLED is offset
  4mm further from the MCU than the nice!view so their pin headers don't
  land on top of each other (see "Display clearance" below) — this was not
  the case in the first pass of this design and is worth knowing about if you
  ever add a third display option here.

Pin budget: 18 of the Pro Micro's 21 named GPIO are used (16 from v1's matrix/
encoder/display + 2 new for the OLED's SDA/SCL). That's the last 2 free pins
— there's no headroom left for anything further without dropping something.

## Handedness

`left.kicad_pcb` and `right.kicad_pcb` are genuinely mirrored (verified both
numerically — no two switches share a coordinate between the files — and
visually, see `outlines/switch_plate.png` vs `switch_plate_mirror.png`: the
thumb cluster sits on the right side of `left`'s outline and the left side of
`right`'s, which is the correct way around for each hand's thumb to reach
toward the center of the keyboard).

## Display clearance

The nice!view and SSD1306 footprints were originally anchored at the exact
same point, which seemed harmless since only one is ever populated. It
wasn't: both footprints' copper pads are still etched into the fab
regardless of which one gets a component soldered on, and at the same
anchor point their 1.7mm pads (2.54mm pitch for nice!view, interleaved at
1.27mm pitch for the OLED) physically overlapped by ~0.43mm on the same
copper layer carrying different nets — a real short baked into every board,
not a false DRC warning.

Fixed by giving the OLED its own anchor 4mm further from the MCU than the
nice!view's. Verified numerically against the actual generated
`left.kicad_pcb`/`right.kicad_pcb`: nearest nice!view-to-OLED pad clearance
is now ~2.5mm (was -0.43mm), and the OLED's nearest pad is ~1.1mm clear of
the rotary encoder's footprint, so there was room for this without
relocating the OLED elsewhere on the board. `include_courtyard: false` is
still set on both display footprints — their body/silkscreen outlines still
overlap on purpose (cosmetic only, no copper there), which is a real but
harmless DRC courtyard warning to suppress, unlike the pad issue above which
was a genuine fab defect.

## What's unchanged from v1

Matrix layout, column/row nets, diode direction, encoder wiring, screw
positions, board outline shape — all identical to v1's design, just split
into two boards instead of one reversible one. The firmware side (ZMK pin
mapping, right-half column reversal, matrix transform) needs no changes for
the wireless build; it's the same electrical layout as before.

## How this was built and verified

This config was actually run through the real `ergogen` CLI (v4.2.1) and
iterated on until it generated clean output, rather than written and pushed
untested:

- Vendored the needed `ceoloide/*` footprints locally under `footprints/
  ceoloide/` (the installed ergogen CLI doesn't fetch community footprints
  from GitHub automatically — only the built-in footprint types).
- Verified component counts per half: 25 switches, 25 diodes (matches v1's
  count exactly — the encoder's own push-button uses the encoder footprint's
  integrated S1/S2 pins, not a separate switch), 1 MCU, 1 encoder, 1 reset
  button, 5 mounting holes, 1 of each display footprint. Identical on both
  halves.
- Verified **zero** solder-jumper-style pads anywhere in either output file
  (searched for the 0.2mm jumper pad signature v1 had — none found).
- Verified both halves are genuinely distinct geometry, not an accidental
  duplicate (compared full coordinate sets, confirmed no overlap; caught and
  fixed a real bug along the way where `asym: right` was double-mirroring
  points I'd already explicitly targeted by name, which silently produced two
  identical boards on the first pass).
- Verified the OLED's SDA/SCL nets land on the correct MCU pins (P2/P1)
  pointed at in the config.
- Rendered both outlines to PNG and visually confirmed handedness (see
  above).

## What's left for you

As discussed — I'm not touching the KiCad side; that's yours to finish:

1. Open `ergogen_pre_generated_pcbs/left.kicad_pcb` and `right.kicad_pcb` in
   KiCad. Footprints and some pre-routed traces (from `include_traces: true`
   on the MCU/display footprints) are placed; the rest of the routing
   (columns, rows, power) is manual, same as v1.
2. Double check the board outline, screw positions, and MCU/display placement
   look right for your case — the outline/anchor math is unchanged from v1,
   but worth a glance since this is a fresh generation.
3. Decide if you want to populate nice!view+nice!nano or OLED+RP2040 on a
   given physical board, and only solder the one display footprint you're
   using (leave the other empty).
4. When you're ready to fab, you'd want to review DRC in KiCad as usual —
   note I disabled courtyard checking on both display footprints specifically
   so their intentional overlap doesn't throw a false DRC warning; any other
   DRC findings are real and worth addressing.

If you tweak `config.yaml` (position adjustments, outline shape, etc.) and
want to regenerate, from this directory run:

```
npx ergogen . -o <output-dir> --svg
```

(`.` works because this folder itself has `config.yaml` + `footprints/` —
ergogen's directory mode picks both up automatically.)

## Firmware, when you get there

- **Wireless build (nice!nano, ZMK)**: same `boards/shields/pseudo_kb`
  firmware as before — matrix/pin mapping is unchanged.
- **Wired build (RP2040 Pro Micro board, QMK/Vial)**: new firmware, since
  QMK's config format is entirely different from ZMK's. Ping me when you've
  got a board in hand and I'll help set up the QMK keyboard definition
  (matrix, keymap, Vial JSON) using this same pin map.

## Licensing note

The vendored `footprints/ceoloide/*.js` files are
CC-BY-NC-SA-4.0-licensed by their author (Marco Massarelli / ceoloide) —
fine for this personal/hobby project, just noting it since they're now
committed directly into this repo rather than fetched at build time.
