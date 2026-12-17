# Mission: AI Ready

A free, gamified course for faculty and staff on the **safe, ethical, and effective use of generative AI in higher education**. It's Module 1, Foundations of Artificial Intelligence, and it works for any college or university.

**Play it in your browser:** https://lilmnstr-xak3p.github.io/ai-ready-ecourseware/
**Put it in your LMS:** download `dist/AI-Ready-Module1-SCORM.zip` (SCORM 1.2) and import it as a graded assignment.

Created by Professor Lily Morningstar · [lilmnstr.com](https://lilmnstr.com)

## What's inside
- **Five lessons:** Understanding Generative AI · Safe Use · Ethical Use · Effective Use · From the AI Landscape to Institutional Leadership
- **Games in every lesson:** Next Token, Hallucination Hunt, Citation Detective, the Five P Gauntlet, and more
- **A Mission Check** after each lesson and a 15-question **Module 1 Checkpoint**
- **Five optional Electives:** Myth Buster, Token Lab, Predictability Lab, Agent Academy, and Context Lab
- **Extras:** an AI history timeline, the Turing Test Imitation Game, an ELIZA-style chat, and a Champion's Toolkit
- **Rewards:** XP, levels, seals, and a printable certificate. Learners who pass become an **AI Champion**.

## Two ways to run it
| Where | Behavior |
|---|---|
| **Browser** (GitHub Pages, or any static host) | Every lesson is open. Progress stays in this browser, and nothing is sent anywhere. |
| **LMS** (Canvas, Moodle, Blackboard, D2L via SCORM 1.2) | Lessons unlock in order. Best scores report to the gradebook. |

## Packages (in `dist/`)
| File | Use |
|---|---|
| `AI-Ready-Module1-SCORM.zip` | Learner copy. Lessons unlock in order. |
| `AI-Ready-Module1-REVIEW-COPY-SCORM.zip` | Review copy. Every lesson is open, and a banner says so. Scores still report. |

## Grading (LMS mode)
- **Score:** each Mission Check is worth 10%, and the Module 1 Checkpoint is worth 50%. Best scores count.
- **Pass:** at least 80% overall, with every mission cleared.
- **Rewards:** XP and seals never affect the score.

## Make it yours
| Change | Where |
|---|---|
| Course title, levels, seals, passing score, weights | `courseware/data/course.js` |
| Lesson text and question banks | `courseware/data/lesson-*.js`. Each option is `[text, 1 if correct else 0, feedback]`. |
| Toolkit links | `COURSE.toolkit` in `courseware/data/history.js` |
| Colors and logo | the variables at the top of `courseware/css/main.css`; `courseware/assets/images/logo.svg` |

Lessons refer to "your institution's policy" wherever local rules apply. Add your own policy links in the Toolkit.

## Build
Run `python3 build.py`. It writes the manifest and checks for missing files, localhost paths, and institution-specific names, then builds both ZIPs.

## Preview locally
Run `python3 -m http.server 8800`, then open `http://localhost:8800/courseware/index.html`.
`tests/harness.html` is a mock LMS player that shows the SCORM values a gradebook would receive.

## License
- **Course content** (lesson text, questions, game scenarios, documentation): [CC BY-NC-SA 4.0](LICENSE-BY-NC-SA-4.0.md). You may share and adapt it for non-commercial use if you credit **Lily Morningstar** and share your version under the same license.
- **Source code** (JavaScript, CSS, build tools): [MIT](LICENSE).
- **Third-party parts** keep their own terms: the bundled fonts (SIL Open Font License, see `courseware/assets/fonts/LICENSES.txt`), linked videos, and the external sites listed in the Toolkit.

Suggested credit: *"Mission: AI Ready" by Lily Morningstar (lilmnstr.com), licensed under CC BY-NC-SA 4.0.*

## Notes
- **Fiction:** story characters, documents, and sample outputs are fictional.
- **Inspirations:** the AI history and Turing Test activities draw on the AI Examples collection, credited in the course.
- **Saved progress:** about 1,800 of SCORM 1.2's 4,096 characters.
- **Accessibility:** see [ACCESSIBILITY.md](ACCESSIBILITY.md) for what was designed and tested toward WCAG 2.2 AA, and what wasn't.
