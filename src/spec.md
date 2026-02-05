# Specification

## Summary
**Goal:** Add an in-app celebration when the homepage Valentine “YES” button is clicked, and refine chatbot auto-question behavior by personality.

**Planned changes:**
- Replace any placeholder “YES” button behavior in `HeroValentinePopup` with an in-app celebration: show a heart burst overlay animation and display a cute sticker (no browser alerts).
- Ensure the heart animation/sticker behavior respects reduced-motion preferences (reduced intensity or less motion when enabled).
- Update chatbot logic so only “girl” and “boy” personalities may auto-ask “Will you be my Valentine?” (at most once per chat session), and prevent this auto-ask for the “adviser” personality while preserving existing day-specific and gift/idea/help replies.

**User-visible outcome:** Clicking “YES” in the Valentine prompt triggers a celebratory heart animation and shows a cute sticker in the app, and the chatbot only auto-asks the Valentine question for flirting personalities (once per session) while the adviser personality never auto-asks it.
