# entering-animations — examples

## Staggered list
```tsx
const enter = (i: number) =>
  FadeInDown.springify().damping(motion.spring.sheet.damping).stiffness(motion.spring.sheet.stiffness)
    .delay(Math.min(i, 6) * motion.stagger)
    .reduceMotion(ReduceMotion.System);

{items.map((item, i) => (
  <Animated.View key={item.id} entering={enter(i)}>
    <MaintenanceCard item={item} status={statusOf(item)} onDone={handleDone} />
  </Animated.View>
))}
```
For a stable list, memoize builders: `const builders = useMemo(() => items.map((_, i) => enter(i)), [items.length])`.

## Mark as done
```tsx
const handleDone = (id: string) => {
  haptics.success();
  setDoneIds((ids) => new Set(ids).add(id)); // card leaves with exiting, others slide via layout
};
```

## Do not use `withInitialValues`
Tested 2026-12-09 (Reanimated 4.7.1): an entering animation with `withInitialValues` on an item
breaks its later `layout` transition (tile stays in place) and made the dynamically sized drawer jitter.
Use the builder defaults (`FadeInDown`, `ZoomIn`) instead.

## Conditional extras with reduce motion
```tsx
const reduced = useReducedMotion();
const delay = reduced ? 0 : index * motion.stagger;
```
