# Specification

## Summary
**Goal:** Add a “Catch the Hearts” Valentine mini-game to the React app where users click floating hearts to increase a score.

**Planned changes:**
- Create a new reusable React + TypeScript mini-game component with a fixed-height (300px) play area, spawning heart emojis every 500ms at random horizontal positions along the bottom.
- Animate hearts upward at randomized speeds, remove hearts when they exit the play area, and increment a visible score when a heart is clicked (removing it immediately).
- Integrate the mini-game into an existing navigable app view (e.g., homepage in `App.tsx`) with English title/instructions/score label and Valentine-themed styling (centered max width ~400px, rounded play area, soft pink background).
- Ensure all timers/animation loops are cleaned up on unmount and respect reduced-motion preferences by significantly reducing or disabling continuous motion while keeping the click-to-score interaction playable.

**User-visible outcome:** Users can open the app and play “Catch the Hearts” by clicking floating hearts in a Valentine-themed game area to increase their score.
