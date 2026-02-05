# Specification

## Summary
**Goal:** Add a Valentine Week “bot gallery” day-picker to the chatbot flow and make the chat experience day-aware, including a one-time in-chat celebration overlay.

**Planned changes:**
- Insert a bot gallery step after persona selection on the Chatbot page, showing 5 selectable adviser cards (Rose, Propose, Hug, Teddy, Valentine) with images loaded from the provided URLs.
- When a card is selected, hide the gallery and open the chat view; store the selected day in React state and pass it into the chat component.
- Update chatbot responses to reference the selected day: show an initial greeting mentioning the chosen adviser and prioritize the selected day’s advice for general prompts while keeping existing keyword-based behavior working.
- Ensure the “love animation” celebration overlay (with the provided GIF) triggers exactly once per chat session the first time the bot asks “Will you be my Valentine?”, and is dismissible (e.g., click outside/close/Escape) without blocking further chat.

**User-visible outcome:** Users can pick a Valentine Week adviser from a 5-card gallery and then chat with day-specific greetings/advice; the celebration overlay appears once the first time the bot asks the Valentine question.
