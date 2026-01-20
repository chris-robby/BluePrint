# GoalForge - App Design Document
## Harvard Goal Strategy Framework Mobile App

---

## Design Philosophy

**Aesthetic Direction: Refined Minimalism with Warm Confidence**

The app should feel like a trusted mentor - calm, structured, and encouraging. Not cold and corporate, not overly playful. It should convey:

- **Clarity** - Clean layouts that reduce cognitive load
- **Warmth** - Soft colors that feel inviting, not sterile
- **Progress** - Visual feedback that celebrates small wins
- **Focus** - Limited options per screen to prevent overwhelm

**Color Palette**

| Role | Color | Hex |
|------|-------|-----|
| Background (Primary) | Deep Charcoal | #1C1C1E |
| Background (Secondary) | Soft Black | #2C2C2E |
| Surface/Cards | Dark Gray | #3A3A3C |
| Accent (Primary) | Warm Amber | #F5A623 |
| Accent (Secondary) | Soft Teal | #4ECDC4 |
| Success | Muted Green | #7CB342 |
| Warning | Soft Orange | #FF8A65 |
| Text (Primary) | Off White | #F5F5F5 |
| Text (Secondary) | Light Gray | #A1A1A6 |
| Text (Muted) | Medium Gray | #636366 |

**Typography**

| Use | Font | Weight |
|-----|------|--------|
| Headlines | SF Pro Display / Poppins | Bold (700) |
| Body | SF Pro Text / Inter | Regular (400) |
| Labels | SF Pro Text / Inter | Medium (500) |
| Numbers/Stats | SF Mono / JetBrains Mono | Medium (500) |

---

## Complete User Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                         APP LAUNCH                               │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
                    ┌─────────────────┐
                    │  First Time?    │
                    └─────────────────┘
                      │           │
                     Yes          No
                      │           │
                      ▼           ▼
            ┌──────────────┐  ┌──────────────┐
            │  Onboarding  │  │   Dashboard  │
            │   (4 screens)│  │              │
            └──────────────┘  └──────────────┘
                    │
                    ▼
            ┌──────────────┐
            │  Sign Up /   │
            │    Login     │
            └──────────────┘
                    │
                    ▼
            ┌──────────────┐
            │ Create First │
            │     Goal     │
            └──────────────┘
                    │
                    ▼
            ┌──────────────┐
            │   Dashboard  │
            └──────────────┘
```

---

## Screen-by-Screen Design

### 1. ONBOARDING SCREENS (4 screens)

**Screen 1.1: Welcome**
```
┌────────────────────────────────┐
│                                │
│                                │
│         ┌──────────┐           │
│         │  🎯 ICON │           │
│         └──────────┘           │
│                                │
│         GoalForge              │
│                                │
│    "Goals don't create        │
│     success. Systems do."      │
│                                │
│    Transform your ambitions    │
│    into daily execution.       │
│                                │
│                                │
│    ┌────────────────────────┐  │
│    │      Get Started       │  │
│    └────────────────────────┘  │
│                                │
│         ○ ○ ○ ○                │
│                                │
└────────────────────────────────┘
```

**Screen 1.2: Framework Introduction**
```
┌────────────────────────────────┐
│                                │
│    The Harvard Framework       │
│                                │
│  ┌────────────────────────┐    │
│  │  1. Clear Goals        │    │
│  │     Written, specific, │    │
│  │     measurable         │    │
│  └────────────────────────┘    │
│                                │
│  ┌────────────────────────┐    │
│  │  2. Daily Systems      │    │
│  │     Process over       │    │
│  │     outcomes           │    │
│  └────────────────────────┘    │
│                                │
│  ┌────────────────────────┐    │
│  │  3. If-Then Rules      │    │
│  │     Pre-planned        │    │
│  │     responses          │    │
│  └────────────────────────┘    │
│                                │
│    ┌────────────────────────┐  │
│    │        Next            │  │
│    └────────────────────────┘  │
│                                │
│         ● ○ ○ ○                │
│                                │
└────────────────────────────────┘
```

**Screen 1.3: The Promise**
```
┌────────────────────────────────┐
│                                │
│    What You'll Get             │
│                                │
│                                │
│    ✓  Maximum 3 focused goals  │
│                                │
│    ✓  Daily actionable tasks   │
│                                │
│    ✓  Obstacle-proof plans     │
│                                │
│    ✓  Weekly progress reviews  │
│                                │
│    ✓  30/60/90 day cycles      │
│                                │
│                                │
│    No motivation needed.       │
│    Just follow the system.     │
│                                │
│    ┌────────────────────────┐  │
│    │        Next            │  │
│    └────────────────────────┘  │
│                                │
│         ○ ● ○ ○                │
│                                │
└────────────────────────────────┘
```

**Screen 1.4: Commitment**
```
┌────────────────────────────────┐
│                                │
│    One Small Ask               │
│                                │
│                                │
│    This framework requires     │
│    daily check-ins.            │
│                                │
│    Just 2 minutes each day.    │
│                                │
│    Can you commit to that?     │
│                                │
│                                │
│    ┌────────────────────────┐  │
│    │   Yes, I'm Ready       │  │
│    └────────────────────────┘  │
│                                │
│    ┌────────────────────────┐  │
│    │   Not Right Now        │  │
│    └────────────────────────┘  │
│                                │
│         ○ ○ ● ○                │
│                                │
└────────────────────────────────┘
```

---

### 2. AUTHENTICATION SCREENS

**Screen 2.1: Sign Up**
```
┌────────────────────────────────┐
│  ←                             │
│                                │
│    Create Account              │
│                                │
│    ┌────────────────────────┐  │
│    │  Full Name             │  │
│    └────────────────────────┘  │
│                                │
│    ┌────────────────────────┐  │
│    │  Email                 │  │
│    └────────────────────────┘  │
│                                │
│    ┌────────────────────────┐  │
│    │  Password              │  │
│    └────────────────────────┘  │
│                                │
│    ┌────────────────────────┐  │
│    │     Create Account     │  │
│    └────────────────────────┘  │
│                                │
│    ─────── or continue ──────  │
│                                │
│    ┌────────────────────────┐  │
│    │  G  Continue with Google│  │
│    └────────────────────────┘  │
│                                │
│    Already have an account?    │
│    Sign In                     │
│                                │
└────────────────────────────────┘
```

---

### 3. GOAL CREATION FLOW (Multi-step)

**Screen 3.1: Goal Input**
```
┌────────────────────────────────┐
│  ←            1/5              │
│                                │
│    What do you want to         │
│    achieve?                    │
│                                │
│    Don't overthink it.         │
│    We'll refine it together.   │
│                                │
│    ┌────────────────────────┐  │
│    │                        │  │
│    │  I want to...          │  │
│    │                        │  │
│    │                        │  │
│    │                        │  │
│    └────────────────────────┘  │
│                                │
│    Examples:                   │
│    • Get healthier             │
│    • Start a side business     │
│    • Learn a new skill         │
│                                │
│                                │
│    ┌────────────────────────┐  │
│    │        Continue        │  │
│    └────────────────────────┘  │
│                                │
└────────────────────────────────┘
```

**Screen 3.2: Goal Refinement (Guided Form)**
```
┌────────────────────────────────┐
│  ←            2/5              │
│                                │
│    Let's make it specific      │
│                                │
│    Your goal: "Get healthier"  │
│                                │
│    What does success look      │
│    like? Be specific.          │
│                                │
│    ┌────────────────────────┐  │
│    │  Lose 10kg / Run 5km / │  │
│    │  Sleep 7hrs nightly    │  │
│    └────────────────────────┘  │
│                                │
│    How will you measure it?    │
│                                │
│    ┌────────────────────────┐  │
│    │  Weekly weigh-in /     │  │
│    │  Track with app        │  │
│    └────────────────────────┘  │
│                                │
│    By when?                    │
│                                │
│    ┌────────────────────────┐  │
│    │  📅  Select deadline   │  │
│    └────────────────────────┘  │
│                                │
│    ┌────────────────────────┐  │
│    │        Continue        │  │
│    └────────────────────────┘  │
│                                │
└────────────────────────────────┘
```

**Screen 3.3: Refined Goal Preview**
```
┌────────────────────────────────┐
│  ←            3/5              │
│                                │
│    Your Harvard-Style Goal     │
│                                │
│  ┌────────────────────────────┐│
│  │                            ││
│  │  "By March 31, 2026, I     ││
│  │   will lose 10kg by        ││
│  │   exercising 4x per week   ││
│  │   and tracking my weight   ││
│  │   every Sunday."           ││
│  │                            ││
│  │  ✓ Specific                ││
│  │  ✓ Measurable              ││
│  │  ✓ Time-bound              ││
│  │                            ││
│  └────────────────────────────┘│
│                                │
│    ┌────────────────────────┐  │
│    │   Looks Good           │  │
│    └────────────────────────┘  │
│                                │
│    ┌────────────────────────┐  │
│    │   Edit Goal            │  │
│    └────────────────────────┘  │
│                                │
└────────────────────────────────┘
```

**Screen 3.4: Process Tasks Setup**
```
┌────────────────────────────────┐
│  ←            4/5              │
│                                │
│    Daily & Weekly Actions      │
│                                │
│    You control actions,        │
│    not outcomes.               │
│                                │
│    Suggested tasks:            │
│                                │
│  ┌────────────────────────────┐│
│  │ ☑ Exercise 30 min     Daily││
│  └────────────────────────────┘│
│  ┌────────────────────────────┐│
│  │ ☑ Log meals           Daily││
│  └────────────────────────────┘│
│  ┌────────────────────────────┐│
│  │ ☑ Weigh-in           Weekly││
│  └────────────────────────────┘│
│  ┌────────────────────────────┐│
│  │ ☐ Meal prep          Weekly││
│  └────────────────────────────┘│
│                                │
│    ┌────────────────────────┐  │
│    │  + Add Custom Task     │  │
│    └────────────────────────┘  │
│                                │
│    ┌────────────────────────┐  │
│    │        Continue        │  │
│    └────────────────────────┘  │
│                                │
└────────────────────────────────┘
```

**Screen 3.5: If-Then Rules Setup**
```
┌────────────────────────────────┐
│  ←            5/5              │
│                                │
│    Plan for Obstacles          │
│                                │
│    Pre-decide what you'll do   │
│    when things get hard.       │
│                                │
│    Select your If-Then rules:  │
│                                │
│  ┌────────────────────────────┐│
│  │ ☑ If I feel unmotivated    ││
│  │   → I'll exercise 5 min    ││
│  └────────────────────────────┘│
│  ┌────────────────────────────┐│
│  │ ☑ If I miss a day          ││
│  │   → I'll resume tomorrow   ││
│  └────────────────────────────┘│
│  ┌────────────────────────────┐│
│  │ ☐ If I'm traveling         ││
│  │   → I'll do bodyweight     ││
│  └────────────────────────────┘│
│  ┌────────────────────────────┐│
│  │ ☐ If I feel hungry         ││
│  │   → I'll drink water first ││
│  └────────────────────────────┘│
│                                │
│    ┌────────────────────────┐  │
│    │  + Create Custom Rule  │  │
│    └────────────────────────┘  │
│                                │
│    ┌────────────────────────┐  │
│    │     Complete Setup     │  │
│    └────────────────────────┘  │
│                                │
└────────────────────────────────┘
```

---

### 4. MAIN DASHBOARD

**Screen 4.1: Dashboard (Home)**
```
┌────────────────────────────────┐
│                                │
│  Good morning, Alex            │
│  Day 12 of your journey        │
│                                │
│  ┌────────────────────────────┐│
│  │  TODAY'S FOCUS             ││
│  │                            ││
│  │  3/5 tasks completed       ││
│  │  ████████░░░░░░░░  60%     ││
│  │                            ││
│  └────────────────────────────┘│
│                                │
│  Today's Tasks                 │
│                                │
│  ┌────────────────────────────┐│
│  │ ✓ Exercise 30 min          ││
│  └────────────────────────────┘│
│  ┌────────────────────────────┐│
│  │ ✓ Log meals                ││
│  └────────────────────────────┘│
│  ┌────────────────────────────┐│
│  │ ✓ Drink 2L water           ││
│  └────────────────────────────┘│
│  ┌────────────────────────────┐│
│  │ ○ Evening walk             ││
│  └────────────────────────────┘│
│  ┌────────────────────────────┐│
│  │ ○ Review tomorrow's plan   ││
│  └────────────────────────────┘│
│                                │
│  ┌────────────────────────────┐│
│  │    End Day & Reflect  →    ││
│  └────────────────────────────┘│
│                                │
│  ┌─────┬─────┬─────┬─────┐    │
│  │ 🏠  │ 🎯  │ 📊  │ ⚙️  │    │
│  │Home │Goals│Stats│Mail │    │
│  └─────┴─────┴─────┴─────┘    │
└────────────────────────────────┘
```

---

### 5. GOALS LIST SCREEN

**Screen 5.1: All Goals**
```
┌────────────────────────────────┐
│                                │
│  My Goals                      │
│  2 of 3 slots used             │
│                                │
│  ┌────────────────────────────┐│
│  │  🏃 Lose 10kg              ││
│  │                            ││
│  │  Day 12 • 68% on track     ││
│  │  ████████████░░░░          ││
│  │                            ││
│  │  Due: March 31, 2026       ││
│  └────────────────────────────┘│
│                                │
│  ┌────────────────────────────┐│
│  │  💼 Side Business          ││
│  │                            ││
│  │  Day 8 • 45% on track      ││
│  │  ███████░░░░░░░░░          ││
│  │                            ││
│  │  Due: June 30, 2026        ││
│  └────────────────────────────┘│
│                                │
│  ┌ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ┐│
│  │                            ││
│       + Add New Goal           │
│  │    (1 slot remaining)      ││
│  └ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ┘│
│                                │
│                                │
│  ┌─────┬─────┬─────┬─────┐    │
│  │ 🏠  │ 🎯  │ 📊  │ ⚙️  │    │
│  │Home │Goals│Stats│Mail │    │
│  └─────┴─────┴─────┴─────┘    │
└────────────────────────────────┘
```

---

### 6. GOAL DETAIL SCREEN

**Screen 6.1: Goal Detail View**
```
┌────────────────────────────────┐
│  ←                        ⋮    │
│                                │
│  🏃 Lose 10kg                  │
│                                │
│  "By March 31, 2026, I will    │
│   lose 10kg by exercising 4x   │
│   per week..."                 │
│                                │
│  ┌────────────────────────────┐│
│  │  Progress                  ││
│  │                            ││
│  │  68%        Day 12 of 90   ││
│  │  ████████████░░░░          ││
│  │                            ││
│  │  Current: 75kg → 72kg      ││
│  │  Target: 65kg              ││
│  └────────────────────────────┘│
│                                │
│  ┌──────────┐ ┌──────────┐     │
│  │ Process  │ │ If-Then  │     │
│  │  Tasks   │ │  Rules   │     │
│  └──────────┘ └──────────┘     │
│                                │
│  Daily Tasks                   │
│  ┌────────────────────────────┐│
│  │ ○ Exercise 30 min          ││
│  │ ○ Log meals                ││
│  │ ○ Drink 2L water           ││
│  └────────────────────────────┘│
│                                │
│  Weekly Tasks                  │
│  ┌────────────────────────────┐│
│  │ ○ Weigh-in (Sunday)        ││
│  │ ○ Meal prep (Sunday)       ││
│  └────────────────────────────┘│
│                                │
└────────────────────────────────┘
```

**Screen 6.2: If-Then Rules Tab**
```
┌────────────────────────────────┐
│  ←                        ⋮    │
│                                │
│  🏃 Lose 10kg                  │
│                                │
│  ┌──────────┐ ┌──────────┐     │
│  │ Process  │ │ If-Then  │     │
│  │  Tasks   │ │  Rules ● │     │
│  └──────────┘ └──────────┘     │
│                                │
│  Your If-Then Rules            │
│                                │
│  ┌────────────────────────────┐│
│  │  IF I feel unmotivated     ││
│  │  ─────────────────────     ││
│  │  THEN I'll exercise for    ││
│  │  just 5 minutes            ││
│  │                            ││
│  │  Used 3 times  ✓           ││
│  └────────────────────────────┘│
│                                │
│  ┌────────────────────────────┐│
│  │  IF I miss a day           ││
│  │  ─────────────────────     ││
│  │  THEN I'll resume          ││
│  │  immediately, no guilt     ││
│  │                            ││
│  │  Used 1 time  ✓            ││
│  └────────────────────────────┘│
│                                │
│  ┌────────────────────────────┐│
│  │  + Add New If-Then Rule    ││
│  └────────────────────────────┘│
│                                │
└────────────────────────────────┘
```

---

### 7. DAILY CHECK-IN FLOW

**Screen 7.1: End of Day Reflection**
```
┌────────────────────────────────┐
│              ✕                 │
│                                │
│    Daily Reflection            │
│    January 19, 2026            │
│                                │
│    Quick check-in (2 min)      │
│                                │
│  ┌────────────────────────────┐│
│  │  Did you execute today's   ││
│  │  process tasks?            ││
│  │                            ││
│  │  ┌─────┐  ┌─────┐  ┌─────┐ ││
│  │  │ Yes │  │ Some│  │ No  │ ││
│  │  └─────┘  └─────┘  └─────┘ ││
│  └────────────────────────────┘│
│                                │
│  ┌────────────────────────────┐│
│  │  What blocked you today?   ││
│  │  (if anything)             ││
│  │                            ││
│  │  ┌────────────────────┐    ││
│  │  │ Time  │ Energy │ ...│   ││
│  │  └────────────────────┘    ││
│  │  ┌────────────────────┐    ││
│  │  │ Other:             │    ││
│  │  └────────────────────┘    ││
│  └────────────────────────────┘│
│                                │
│  ┌────────────────────────────┐│
│  │  Did you use any If-Then   ││
│  │  rules today?              ││
│  │                            ││
│  │  ┌─────┐  ┌─────┐          ││
│  │  │ Yes │  │ No  │          ││
│  │  └─────┘  └─────┘          ││
│  └────────────────────────────┘│
│                                │
│    ┌────────────────────────┐  │
│    │    Complete Check-in   │  │
│    └────────────────────────┘  │
│                                │
└────────────────────────────────┘
```

**Screen 7.2: Reflection Complete**
```
┌────────────────────────────────┐
│                                │
│                                │
│                                │
│            ✓                   │
│                                │
│    Day 12 Complete             │
│                                │
│    You're building the habit.  │
│                                │
│  ┌────────────────────────────┐│
│  │                            ││
│  │    🔥 12 day streak        ││
│  │                            ││
│  └────────────────────────────┘│
│                                │
│    This week: 5/7 days         │
│    executed fully              │
│                                │
│    Keep going. Systems work.   │
│                                │
│                                │
│    ┌────────────────────────┐  │
│    │    Back to Dashboard   │  │
│    └────────────────────────┘  │
│                                │
│                                │
│                                │
└────────────────────────────────┘
```

---

### 8. WEEKLY REVIEW SCREEN

**Screen 8.1: Weekly Review**
```
┌────────────────────────────────┐
│  ←                             │
│                                │
│    Weekly Review               │
│    Week of Jan 13-19           │
│                                │
│  ┌────────────────────────────┐│
│  │  Execution Rate            ││
│  │                            ││
│  │        71%                 ││
│  │  ██████████████░░░░░       ││
│  │                            ││
│  │  5 of 7 days fully         ││
│  │  executed                  ││
│  └────────────────────────────┘│
│                                │
│  ┌────────────────────────────┐│
│  │  Task Breakdown            ││
│  │                            ││
│  │  Exercise      ██████░ 6/7 ││
│  │  Log meals     █████░░ 5/7 ││
│  │  Water         ███████ 7/7 ││
│  │  Evening walk  ████░░░ 4/7 ││
│  └────────────────────────────┘│
│                                │
│  ┌────────────────────────────┐│
│  │  Pattern Detected          ││
│  │                            ││
│  │  ⚠️ You missed "Evening    ││
│  │  walk" 3 times this week,  ││
│  │  all on workdays.          ││
│  │                            ││
│  │  Consider: Move to morning ││
│  │  or reduce to 10 minutes?  ││
│  └────────────────────────────┘│
│                                │
│    ┌────────────────────────┐  │
│    │   Adjust Process  →    │  │
│    └────────────────────────┘  │
│                                │
└────────────────────────────────┘
```

---

### 9. STATS/PROGRESS SCREEN

**Screen 9.1: Statistics Overview**
```
┌────────────────────────────────┐
│                                │
│  Statistics                    │
│                                │
│  ┌────────────────────────────┐│
│  │  Overall Execution         ││
│  │                            ││
│  │  This Week     Last Week   ││
│  │    71%           65%       ││
│  │    ↑ 6%                    ││
│  └────────────────────────────┘│
│                                │
│  ┌────────────────────────────┐│
│  │  30-Day View               ││
│  │                            ││
│  │  ░▓▓▓▓░▓▓▓▓▓░▓▓▓▓▓▓▓▓▓▓░▓▓ ││
│  │                            ││
│  │  ▓ = 80%+ execution        ││
│  │  ░ = Below 80%             ││
│  └────────────────────────────┘│
│                                │
│  ┌────────────────────────────┐│
│  │  Streaks                   ││
│  │                            ││
│  │  Current:  🔥 12 days      ││
│  │  Best:     🏆 18 days      ││
│  └────────────────────────────┘│
│                                │
│  ┌────────────────────────────┐│
│  │  If-Then Rules Used        ││
│  │                            ││
│  │  This week: 4 times        ││
│  │  Most used: "5 min rule"   ││
│  └────────────────────────────┘│
│                                │
│  ┌─────┬─────┬─────┬─────┐    │
│  │ 🏠  │ 🎯  │ 📊  │ ⚙️  │    │
│  └─────┴─────┴─────┴─────┘    │
└────────────────────────────────┘
```

---

### 10. 30/60/90 DAY REVIEW

**Screen 10.1: Cycle Review Prompt**
```
┌────────────────────────────────┐
│                                │
│                                │
│        🎉                      │
│                                │
│    30 Days Complete!           │
│                                │
│    Time for your first         │
│    cycle review.               │
│                                │
│    This is where real          │
│    progress happens.           │
│                                │
│                                │
│    ┌────────────────────────┐  │
│    │   Start Review  →      │  │
│    └────────────────────────┘  │
│                                │
│    ┌────────────────────────┐  │
│    │   Remind Me Tomorrow   │  │
│    └────────────────────────┘  │
│                                │
│                                │
└────────────────────────────────┘
```

**Screen 10.2: Cycle Review Questions**
```
┌────────────────────────────────┐
│  ←         1/4                 │
│                                │
│    30-Day Review               │
│    🏃 Lose 10kg                │
│                                │
│  ┌────────────────────────────┐│
│  │  What worked well?         ││
│  │                            ││
│  │  ┌──────────────────────┐  ││
│  │  │ Morning exercise     │  ││
│  │  │ worked better than   │  ││
│  │  │ evening...           │  ││
│  │  └──────────────────────┘  ││
│  └────────────────────────────┘│
│                                │
│  ┌────────────────────────────┐│
│  │  Quick Reflection          ││
│  │                            ││
│  │  ○ Ahead of schedule       ││
│  │  ● On track                ││
│  │  ○ Behind, but salvageable ││
│  │  ○ Need major changes      ││
│  └────────────────────────────┘│
│                                │
│    ┌────────────────────────┐  │
│    │        Next            │  │
│    └────────────────────────┘  │
│                                │
└────────────────────────────────┘
```

---

### 11. SETTINGS SCREEN

**Screen 11.1: Settings**
```
┌────────────────────────────────┐
│                                │
│  Settings                      │
│                                │
│  Account                       │
│  ┌────────────────────────────┐│
│  │  Alex Thompson             ││
│  │  alex@email.com        →   ││
│  └────────────────────────────┘│
│                                │
│  Notifications                 │
│  ┌────────────────────────────┐│
│  │  Daily reminder     ──●    ││
│  │  Time: 9:00 PM         →   ││
│  └────────────────────────────┘│
│  ┌────────────────────────────┐│
│  │  Weekly review      ──●    ││
│  │  Day: Sunday           →   ││
│  └────────────────────────────┘│
│                                │
│  Review Cycles                 │
│  ┌────────────────────────────┐│
│  │  Cycle length          →   ││
│  │  30 days                   ││
│  └────────────────────────────┘│
│                                │
│  Data                          │
│  ┌────────────────────────────┐│
│  │  Export my data        →   ││
│  └────────────────────────────┘│
│  ┌────────────────────────────┐│
│  │  Delete account        →   ││
│  └────────────────────────────┘│
│                                │
│  ┌─────┬─────┬─────┬─────┐    │
│  │ 🏠  │ 🎯  │ 📊  │ ⚙️  │    │
│  └─────┴─────┴─────┴─────┘    │
└────────────────────────────────┘
```

---

## Navigation Structure

```
Tab Navigation (Bottom)
├── Home (Dashboard)
│   └── Daily Check-in (Modal)
├── Goals
│   ├── Goal List
│   ├── Goal Detail
│   │   ├── Process Tasks Tab
│   │   └── If-Then Rules Tab
│   └── Add New Goal (Multi-step)
├── Stats
│   ├── Overview
│   └── Weekly Review
└── Settings
    ├── Account
    ├── Notifications
    └── Review Cycles
```

---

## Component Library Needed

| Component | Description |
|-----------|-------------|
| Button (Primary) | Amber background, dark text |
| Button (Secondary) | Outlined, amber border |
| Button (Ghost) | Text only, subtle |
| Card | Dark surface with subtle border |
| Input Field | Dark background, light border on focus |
| Checkbox | Custom amber checkmark |
| Progress Bar | Amber fill on dark track |
| Tab Bar | Bottom navigation with icons |
| Modal | Slide-up for check-ins |
| Chip/Tag | For selecting options |
| Streak Badge | Fire emoji with count |

---

## Micro-interactions & Animations

1. **Task Completion** - Checkmark animates in with satisfying bounce
2. **Progress Bar** - Smooth fill animation when updating
3. **Card Press** - Subtle scale down on press
4. **Screen Transitions** - Slide left/right for navigation
5. **Streak Counter** - Number rolls up when incrementing
6. **Modal Appearance** - Slide up with slight bounce
7. **Success State** - Confetti or subtle particle effect on milestones

---

## Empty States

**No Goals Yet**
```
┌────────────────────────────────┐
│                                │
│                                │
│          🎯                    │
│                                │
│    No goals yet                │
│                                │
│    The Harvard framework       │
│    starts with clarity.        │
│                                │
│    ┌────────────────────────┐  │
│    │   Create Your First    │  │
│    │        Goal            │  │
│    └────────────────────────┘  │
│                                │
│                                │
└────────────────────────────────┘
```

**No Tasks Today**
```
┌────────────────────────────────┐
│                                │
│          ✓                     │
│                                │
│    All done for today!         │
│                                │
│    Rest well. Tomorrow         │
│    we go again.                │
│                                │
└────────────────────────────────┘
```

---

This document provides the complete visual and structural blueprint for the GoalForge app.
