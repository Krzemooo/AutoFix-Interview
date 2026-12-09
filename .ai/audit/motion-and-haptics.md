# Audit: motion and haptics

## Springs and entering
- [ ] Home: hero and cards enter with spring + stagger (`motion.stagger`), capped for long lists.
- [ ] No linear `withTiming` on elements with "mass" (sheet, cards, bars, press scale).
- [ ] Spring params only from `motion.*` tokens.
- [ ] No jump / flash on first frame; no layout shift after entering.
- [ ] Filter change and "mark as done": cards reorder via layout animation, removed card exits.
- [ ] Pressables: spring press scale, visible pressed state.

## Drawer and gestures
- [ ] Opens with spring; closes by swipe down and backdrop tap.
- [ ] Fast flick closes (velocity); slow short drag springs back.
- [ ] Over-drag up is damped (rubber band) or blocked — never jerky.
- [ ] After close, home touches work (Android, #2764).
- [ ] Tip differs from the previous opening; text stable during animation.
- [ ] Chart bars grow with stagger after open; gauge arc animates on mount.
- [ ] `GestureHandlerRootView` at root; only RNGH v3 API in code.

## Reduce motion (system setting on)
- [ ] No stagger/overshoot; transitions shortened or instant.
- [ ] Drawer still fully usable.

## Haptics (physical device)
| Moment | Expected | Result |
|---|---|---|
| Open drawer | Medium impact | |
| Close (swipe / backdrop) | Light impact, once | |
| Filter / segment / bar tap | selection | |
| Mark as done | success notification | |
| Overdue on screen entry | warning, once | |

- [ ] No haptics on scroll or per frame; none in gorhom `onChange`.
- [ ] Android uses `performAndroidHapticsAsync`.
- [ ] README states that emulators have no haptics.

## Performance
- [ ] UI FPS ~60 while dragging the sheet (Performance Monitor).
- [ ] No `setState` in gesture/animation callbacks.
