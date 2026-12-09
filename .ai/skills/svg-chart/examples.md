# svg-chart — examples

## Animated bar
```tsx
const AnimatedRect = Animated.createAnimatedComponent(Rect);

function Bar({ x, width, value, max, height, index, color }: BarProps) {
  const progress = useSharedValue(0);
  useEffect(() => {
    progress.set(withDelay(index * motion.stagger,
      withSpring(1, { ...motion.spring.chart, reduceMotion: ReduceMotion.System })));
  }, [progress, index]);
  const animatedProps = useAnimatedProps(() => {
    const h = Math.max(0, (value / max) * height * progress.get());
    return { y: height - h, height: h };
  });
  return <AnimatedRect x={x} width={width} rx={6} fill={color} animatedProps={animatedProps} />;
}
```

## Chart container
```tsx
const gap = spacing.sm;
const barW = (width - gap * (data.length - 1)) / data.length;
const max = Math.max(1, ...data.map((d) => d.value));
<View accessibilityRole="image" accessibilityLabel={summary}>
  <Svg width={width} height={height}>
    {data.map((d, i) => (
      <Bar key={d.label} index={i} x={i * (barW + gap)} width={barW} value={d.value} max={max}
        height={height} color={i === data.length - 1 ? colors.accent : colors.surfaceAlt} />
    ))}
  </Svg>
</View>
```

## Gauge (health score)
```tsx
const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const R = 52; const C = 2 * Math.PI * R;
const p = useSharedValue(0);
useEffect(() => { p.set(withSpring(score / 100, motion.spring.chart)); }, [p, score]);
const animatedProps = useAnimatedProps(() => ({ strokeDashoffset: C * (1 - p.get()) }));
<Svg width={120} height={120} viewBox="0 0 120 120">
  <Circle cx={60} cy={60} r={R} stroke={colors.surfaceAlt} strokeWidth={10} fill="none" />
  <AnimatedCircle cx={60} cy={60} r={R} stroke={color} strokeWidth={10} fill="none"
    strokeDasharray={C} strokeLinecap="round" transform="rotate(-90 60 60)" animatedProps={animatedProps} />
</Svg>
```
Gauge color by score: `>= 80 ok`, `>= 50 warn`, else `danger`. Score number as RN `Text` centered on top.
