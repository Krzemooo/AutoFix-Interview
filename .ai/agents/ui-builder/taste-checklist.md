# ui-builder — taste checklist

Answer "yes/no" for every item. Fix every "no" before hand-off.

## Typography
- [ ] Max 3 typography variants per card; all from tokens.
- [ ] Numbers use `tabular-nums` and locale formatting ("148,200 km", "1,250 PLN").
- [ ] No widows or clipping in key texts; `numberOfLines` where text can grow.
- [ ] Layout survives the largest system font size.

## Spacing and layout
- [ ] All spacing on the 4 pt grid; sections further apart than elements inside a card.
- [ ] Aligned to one left edge; equal card paddings.
- [ ] Safe area respected at the top and at the sheet bottom.

## Hierarchy and color
- [ ] Within 1 second it is clear what is most urgent.
- [ ] Status = color + icon + text.
- [ ] One primary CTA in the accent color.
- [ ] Light theme looks intentional, contrast ≥ 4.5:1; no dark theme added.

## Motion and touch
- [ ] Elements enter with springy stagger, no "snap" at the end.
- [ ] Every pressable has a pressed state and a target ≥ 44 pt.
- [ ] Haptics follow [rules/haptics.md](../../rules/haptics.md), no spam.
- [ ] Reduce motion disables stagger/overshoot.

## Details
- [ ] Copy is concrete, no placeholders.
- [ ] Icons from one set, one weight.
- [ ] No console warnings except the deliberately silenced #2785.
