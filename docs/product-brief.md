# Product brief: AutoFix driver home screen

Sources: the recruitment task + the job posting (Autofixer). "AutoFix" is a working name.

## 1. Context
- **Company:** Autofixer, a car-parts marketplace selling across Europe. It has customers, data, suppliers and distribution.
- **New product:** a mobile app with AI for drivers. Mission from the posting: **give the driver independence**.
- **Team and pace:** small startup-style team. Short iterations, user feedback, ownership from idea to production.
- **Target stack:** TypeScript, React Native (Expo), .NET backend, Postgres, LLM (prompts, tool use, agents, evals).
- **This app:** a prototype for the interview. One home screen, no backend or login, local data (JSON). Max 2 hours of work.

## 2. What it is for
A screen where the driver sees in 5 seconds **what needs attention on their car and what to do about it**, without a mechanic visit and without guessing.

Product hypothesis: a driver does not want "car data". They want to know **whether things are OK, what is urgent, and what it will cost**. The answer leads to action (repair, buying parts, a service visit), which ties the product to the marketplace business.

## 3. Who it is for
**Primary persona: "Marek", private driver, 28-50**
- Owns an 8-15-year-old car, drives daily, does some things himself or via a trusted mechanic.
- Fears being ripped off. Cannot judge what is urgent.
- Wants control over deadlines and costs (inspection, insurance, oil, tyres).
- Uses the phone one-handed, often in a hurry (garage, car park, petrol station).

Out of scope: fleets, mechanics, B2B.

## 4. What the home screen shows
Working title: **"My car: what needs attention"**.

1. **Vehicle header** (make, model, year, mileage) and a **health gauge** (0-100) derived from deadlines.
2. **Obligation cards** generated from data: inspection, insurance, oil, winter tyres. Each has a status **OK / soon / overdue**, a due date and days left.
3. **"All / Urgent" filter.** Animates the list change, selection haptic.
4. **Card action:** "Mark as done". Changes the status, recalculates the health gauge, success haptic.
5. **Marketplace link** (visual only, no purchase flow): on cards that need parts (oil, tyres) a "Find parts" button. It hints at the product direction: knowledge about the car leads to a purchase.
6. **"Mechanic tip" button** opens the drawer (below).

## 5. Drawer (task requirement)
A bottom panel opened from the home screen:
- **Random text:** a mechanic tip, different on each open (never the same twice in a row). A mock of the AI layer, designed so it can be swapped for an LLM answer.
- **Image:** an illustration related to the tip or the car.
- **Chart:** bars of car running costs over 6 months (custom, SVG), animated entrance.
- **Motion:** springy opening, close by gesture, staggered element entrance.
- **Haptics:** Medium on open, Light on close.

## 6. Design principles (mapped to the grading criteria)
| Criterion | Our answer |
|---|---|
| Taste and details | Clear hierarchy (one main question: "is it OK?"), consistent typography/spacing/colour tokens, status by colour and text (never colour alone) |
| Motion and haptics | Springs, close gesture, card entrance stagger; haptics only where they carry information |
| Idea for the driver | Answers "what now?" instead of a data table; one-handed, in-a-hurry context (large touch targets) |
| Code and logic | Data in JSON mapped to domain types; statuses and the health score as pure functions; view without logic |
| AI workflow | Instructions and agents in `.ai/`, exported session |
| Communication | README with run steps, 3-5 sentence decision note, 30-60 s recording |

## 7. Data (local JSON)
Vehicle, obligation deadlines (date, type, last done), 6 months of costs, tip pool. Dates are relative to "today" so the demo always shows a mix of OK / soon / overdue.

## 8. Out of scope for the prototype (README "what next")
Derived from the posting; deliberately not done in 2 hours:
- **Real AI layer:** tips from an LLM with tool use (car data as context) and **evals** of answer accuracy.
- **Telemetry and analytics:** Crashlytics (crashes), PostHog (do the "Urgent" filter and "Find parts" really help), experiments.
- **Backend (.NET + Postgres)** and car data sync; parts matching by VIN/plate from the marketplace catalogue.
- **Push notifications** for approaching deadlines.
- **Multiple markets:** i18n (PL/EN first), currencies and date formats.

## 9. What the candidate should show
Not a perfect spec, but: thinking from the driver's problem, ownership (delivered end-to-end in 2 hours), the ability to steer an AI agent and verify its output, and readiness to learn mobile.
