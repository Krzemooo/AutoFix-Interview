# bottom-sheet-drawer — plan A (gorhom 5.2.14)

```tsx
export function InsightsSheet({ sheetRef, tip }: InsightsSheetProps) {
  const insets = useSafeAreaInsets();
  const renderBackdrop = useCallback((p: BottomSheetBackdropProps) => (
    <BottomSheetBackdrop {...p} appearsOnIndex={0} disappearsOnIndex={-1} pressBehavior="close" />
  ), []);
  return (
    <BottomSheetModal ref={sheetRef} enableDynamicSizing backdropComponent={renderBackdrop}
      onDismiss={haptics.close}>
      <BottomSheetView style={{ paddingBottom: insets.bottom + spacing.lg }}>
        <InsightsSheetContent tip={tip} />
      </BottomSheetView>
    </BottomSheetModal>
  );
}
```

## Opening (screen)
```tsx
const sheetRef = useRef<BottomSheetModal>(null);
const [tipIndex, setTipIndex] = useState<number | null>(null);
const handleOpen = () => {
  setTipIndex((prev) => pickDifferentIndex(tips.length, prev));
  haptics.open();
  sheetRef.current?.present();
};
```

## Notes
- `enableDynamicSizing` = one snap sized to content; no `snapPoints` needed.
- Backdrop `pressBehavior="close"`; swipe-to-close is on by default (`enablePanDownToClose`) `[UNVERIFIED default for Modal]`.
- Customize `handleIndicatorStyle` and `backgroundStyle` with tokens (`surface`, `radii.lg`).
- Pressables inside the sheet on Android: use touchables from `@gorhom/bottom-sheet` or RNGH.
- Scrollable content: `BottomSheetScrollView` instead of `ScrollView`.
- Do not use `onChange` for haptics (#2534).
- In `_layout.tsx` (once): `LogBox.ignoreLogs(['[Reanimated] Dependencies should only be used on the web'])` (#2785).
