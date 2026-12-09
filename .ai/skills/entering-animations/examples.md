# entering-animations — examples

## Staggered list
```tsx
const enter = (i: number) =>
  FadeInDown.springify().damping(18).stiffness(180)
    .delay(Math.min(i, 6) * motion.stagger)
    .reduceMotion(ReduceMotion.System);

{items.map((item, i) => (
  <Animated.View key={item.id} entering={enter(i)} exiting={FadeOutLeft}
    layout={LinearTransition.springify().reduceMotion(ReduceMotion.System)}>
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

## Custom initial values
```tsx
const enterUp = FadeInDown.springify().withInitialValues({ opacity: 0, translateY: 24 });
```

## Conditional extras with reduce motion
```tsx
const reduced = useReducedMotion();
const delay = reduced ? 0 : index * motion.stagger;
```
