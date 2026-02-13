

# Valentine's Interactive Experience 💝

A playful, personal, mobile-responsive single-page app with a soft pastel romantic theme — 4 sequential screens driven by React state.

## Design & Theme
- **Color palette**: Soft pinks, cream, warm whites — no harsh reds
- **UI style**: Rounded corners, subtle shadows, clean typography
- **Animations**: Fade-in, scale, slide transitions — smooth and minimal
- **Responsive**: Mobile-first, works beautifully on phones

## Screen 1 — Welcome
- Centered card with fade-in animation
- Title: "Happy Valentine's Day"
- Subtitle: "A small interactive experience for you"
- "Start" button transitions to the Letter screen

## Screen 2 — Letter
- Clean, readable container displaying a heartfelt letter (placeholder text for now)
- "Prove you know us" button moves to the Quiz

## Screen 3 — Quiz Engine
- One question at a time, 4 options each
- Must select the correct answer to proceed
- Wrong answers trigger escalating popup modals (funny → sarcastic → dramatic → fake system warning)
- Shake animation on wrong selections
- Progress bar showing "Question X / Y"
- Questions stored as a data array (easy to edit later)
- Final question triggers a fake "Calculating girlfriend eligibility..." loading screen with progress animation before the result

## Screen 4 — Final Result
- Celebratory card: "Certified Girlfriend — Lifetime Subscription Activated"
- Subtext: "Relationship Level Up Successful"
- Confetti animation
- Glowing "Replay" button resets everything to the Welcome screen

## State Management
- All client-side with React hooks: `currentScreen`, `currentQuestionIndex`, `attemptCount`, `quizCompleted`
- No backend, no login, no database
- Clean, editable code structure

