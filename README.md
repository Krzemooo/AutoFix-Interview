# AutoFix: driver home screen

Expo SDK 58 / React Native 0.88 / TypeScript prototype of the first screen of a car-care app for drivers.
No backend, no login: sample data lives in local JSON.

<img src="design/home/01-default.png" alt="Home screen" width="260"> <img src="design/home/02-drawer.png" alt="Mechanic tip drawer" width="260">

**Demo video (55 s, iOS simulator)**, use the player's fullscreen button for the full view:

https://github.com/user-attachments/assets/682cd550-a755-4bca-8b8b-83aa3e866737

## Run it in a simulator or emulator

Requirements: Node 22.13+, 24.3+ or 26+ (not 23/25), Xcode with an iOS simulator and/or Android Studio with an emulator.

```bash
npm install
npx expo start     # then press i (iOS simulator) or a (Android emulator)
```

- Runs in **Expo Go** (SDK 58); no development build is needed. The CLI installs Expo Go on the simulator.
- Android: start an emulator from Android Studio's Device Manager before pressing `a`.
- Haptics are not felt in simulators. To feel them, open the project in Expo Go on a phone (scan the QR code).

Checks:

```bash
npx tsc --noEmit   # types
npm run lint       # expo lint
npm test           # Jest: domain logic, data mapping, random tip (61 tests)
```

## What the home screen shows and why

The driver opens the app with one question: is my car OK, and what do I have to do now? The answer sits on the car itself:
every maintenance item has a hotspot on an SVG model, and urgent ones are enlarged and labelled, with a bell counter next to the vehicle data.
Below come the next workshop visit and the maintenance tiles, most urgent first, each with one action ("Done", plus "Find parts" for items that need parts, the hook into the Autofixer marketplace).
The mechanic-tip drawer stands in for the future AI layer: a different tip on every open and on "Next tip", an illustration, and the last six months of running costs.
I deliberately cut what did not help the driver decide (health score ring, filters, counters, a dark theme), so the screen stays calm and readable one-handed.

## Interaction, motion and haptics

| Action | Result | Haptic |
|---|---|---|
| Tip button (centre of the nav) | drawer glides up with eased timing, no overshoot; content fades in | medium impact |
| Swipe down, backdrop tap, close button | drawer closes | light impact |
| Next tip | new tip and illustration fade in, never the same tip twice in a row | selection |
| Done on an urgent tile | tile turns OK and slides to its new place, hotspot shrinks, bell count drops | success |
| Bell | scrolls to Maintenance and pulses the urgent tiles once | selection |

Springs are close to critically damped (no bounce), the chart bars grow in a stagger, and every animation respects the system Reduce Motion setting.

## Technical decisions

Every decision with its problem, options and reasoning: [adr/](adr/README.md). Summary:

- **Drawer:** `@gorhom/bottom-sheet` `BottomSheetModal` with dynamic sizing, on Reanimated 4.7.1 + Gesture Handler 3.3 (the versions Expo Go 58 ships).
  It floods the logs with a known warning ([#2785](https://github.com/gorhom/react-native-bottom-sheet/issues/2785)); it is silenced in `src/app/_layout.tsx`.
- **Chart and illustrations:** hand-written `react-native-svg` + Reanimated. `victory-native` needs a Skia version that Expo Go does not include.
- **Data vs view:** `src/data` maps JSON to domain types; `src/domain` holds pure, tested functions (status, sorting, formatting).
  Sample dates shift with today's date, so the demo always shows the designed mix of overdue / soon / OK.
- **Design first:** the screen and the drawer were agreed as HTML mockups before any React code; see [design/home/SPEC.md](design/home/SPEC.md)
  (acceptance criteria, deviations) and [design/home/DECISIONS.md](design/home/DECISIONS.md) (what was chosen and rejected).
- **Light theme only**, tokens in `src/theme/tokens.ts`, copied 1:1 from the accepted mockups.

```
src/
  app/          routes: _layout (providers), index (Home)
  data/         JSON + mappers to domain types
  domain/       pure logic + tests
  features/     home/ (car, vehicle card, visits, tiles, nav), insights/ (drawer, chart, illustrations)
  components/   AppText, Icon, IconTile, PressableScale
  theme/ lib/   tokens; haptics wrapper, random tip picker
```

## AI workflow

Full session export with prompts and answers: [docs/ai-session.html](docs/ai-session.html)
(21 MB, download and open in a browser with internet access; GitHub does not render HTML files).

- **Tools:** omp agent harness with Claude Opus as the main agent and parallel Opus sub-agents.
- **Research and rules first:** a sub-agent researched the current Expo SDK 58 stack and what runs in Expo Go.
  From that I built `.ai/` (rules, agents, skills, commands, hooks, audit checklists), so every agent works with the same verified versions and conventions ([AGENTS.md](AGENTS.md)).
- **Design brainstorm:** a `design-first` skill turned my inspirations into HTML mockups that the agent rendered and showed in the session; several rounds of my feedback, then explicit acceptance.
- **Build:** I wrote the shared contract (tokens, domain types, primitives), then three sub-agents built data/domain/tests, the Home screen and the drawer in parallel; I integrated and verified in the iOS simulator and a browser build.
- **What I checked and corrected:**
  - Expo template shipped React Native 0.88.2 while Expo Go expects 0.88.1: aligned with `npx expo install --fix`.
  - The agent's "Next tip" cross-fade overlapped two paragraphs: replaced with a single fade-in.
  - `withInitialValues` on entering animations silently broke the tile reorder and made the drawer jitter: removed, and recorded as a rule for agents.
  - The drawer bounced at the end of the spring: switched to eased timing; all other springs retuned to stop overshooting.
  - Design calls I overruled: no health score ring, no filter, no second "attention" box, a drawn SVG car instead of a photo.

## What's next

**Before continuing the work:** fix the open findings of the pre-hand-off audit first:
[docs/audit/2026-12-09-full.md](docs/audit/2026-12-09-full.md) (status-pill contrast, screen-reader modality of the drawer,
public git history and the tracked recording, Android run, then the minor items). New features start after that.

- Real AI layer: tips from an LLM with the car's data as context (tool use), plus evaluations of answer accuracy.
- Telemetry and analytics (Crashlytics, PostHog): do "Done" and "Find parts" actually help drivers?
- Backend (.NET + Postgres): vehicle and service history sync; parts matched by VIN from the marketplace catalogue.
- Push reminders for upcoming deadlines; detail screens behind the hotspots and tiles.
- SVG models for more cars, i18n (PL/EN), empty states, and a pass on Android with a physical device for haptics.

## Credits

The car SVG outline is traced from a CC BY 4.0 photo; see [design/home/assets/CREDITS.md](design/home/assets/CREDITS.md).
