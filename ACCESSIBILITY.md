# Accessibility

Designed and tested toward WCAG 2.2 Level AA conformance. This is not a claim of legal compliance. Automated tests do not prove accessibility.

## How it works
- **Keyboard:** Tab, Shift+Tab, Enter, Space, arrow keys in answer groups, Escape in dialogs. No drag-and-drop anywhere.
- **Focus:** moves to the new page heading or feedback; dialogs return focus to the button that opened them; a skip link is the first stop.
- **Screen readers:** semantic landmarks, one `h1` per view, fieldsets and legends for every question, and a polite live region for XP, badges, and step changes.
- **Color:** every state pairs color with text or an icon.
- **Time:** nothing is timed. The XP toast repeats information that also appears in the header.
- **Motion:** no animation is required; `prefers-reduced-motion` is honored.
- **Media:** captions on by default, a text summary for each video, and nothing loaded from YouTube until the learner clicks.
- **Sliders and calculators:** native controls with labels; results update a status region as text.
- **Diagrams:** the LLM walkthrough is text, and "Show all steps" reveals it all at once.

## Testing done (Lesson 1.1 prototype)
| Check | Result |
|---|---|
| axe-core 4.10 on every lesson page, the final, the map, Toolkit, all Electives, and game states | 0 violations after fixes |
| Reflow at 320, 375, 600, 768, 900, and 1024px | No horizontal scrolling |
| Keyboard spot checks: radio groups, Space selection, dialogs | Pass |
| Target size scan | No targets under 24px |
| Contrast of tokens | Measured; see DESIGN-SYSTEM.md |

## Not yet done
- Accessibility review of the external Toolkit sites, which this package does not control.
- Screen reader testing of the chat logs, which use `role="log"`.
- Real screen reader testing (VoiceOver, NVDA, JAWS).
- A full keyboard-only play-through by a person.
- Testing at 200% browser zoom inside an LMS frame.
- Windows High Contrast review.
- Caption accuracy on the embedded video. Its captions are the creator's, and the video needs instructor preview.
