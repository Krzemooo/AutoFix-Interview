# ui-builder — workflow

0. **Design first.** No accepted `design/<screen>/SPEC.md`? Run [design-first](../../skills/design-first/README.md)
   before writing React. Accepted spec = source of truth; see [handoff](../../skills/design-first/handoff.md).
1. **Understand the data.** Read `domain/types.ts` and selectors. Missing field? Add it in JSON → type → mapper,
   never in the view.
2. **Sketch the hierarchy** (in your head or the PR, not in code). What is first, second, background.
   One primary CTA.
3. **Static first.** Build the layout with tokens, no animation. Check light and dark.
4. **Split into components.** Primitives (`Text`, `Card`, `Pill`) in `components/`, screen parts in `features/<x>/`.
5. **States.** Empty (nothing urgent), many items, long texts (`numberOfLines`), large system font.
6. **Interactions.** Pressable + spring press scale, haptics via `@/lib/haptics`, a11y role/label.
7. **Motion.** Staggered entering (`motion.stagger`), layout animation on list change, reduce motion.
8. **Safe area.** Screen top and sheet bottom from `useSafeAreaInsets()`.
9. **Check.** `npx tsc --noEmit`, run on iOS simulator and Android emulator.
10. **Checklist.** Go through [taste-checklist.md](taste-checklist.md); fix every "no".

## Component template

```tsx
type MaintenanceCardProps = { item: MaintenanceItem; status: Status; onDone: (id: string) => void };

export function MaintenanceCard({ item, status, onDone }: MaintenanceCardProps) {
  return (
    <Card>
      <Text variant="headline">{item.label}</Text>
      <StatusPill status={status} />
      <IconButton icon="check" accessibilityLabel={`Mark ${item.label} as done`}
        onPress={() => onDone(item.id)} />
    </Card>
  );
}
```
