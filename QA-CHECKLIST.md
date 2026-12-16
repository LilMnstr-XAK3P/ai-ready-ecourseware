# QA checklist

Checked boxes were verified in a mock SCORM player and browser, not in Canvas.

## Content
- [x] All six Lesson 1.1 outcomes appear as written
- [x] AI terminology, with "Super Intelligence" only where the federal term is explained (build check)
- [ ] Review "What's new in 2026" each term; its figures are dated
- [ ] Instructor reviewed text, questions, and story (see CONTENT-CHANGE-LOG.md)
- [ ] Video previewed by instructor
- [ ] References checked against primary records

## Functionality
- [x] Navigation and page order
- [x] Mission Check stays locked until pages and games are done
- [x] Next Token and Hallucination Hunt complete and award XP once
- [x] Timeline filter, Imitation Game, and ELIZA chat work
- [x] ELIZA crisis message triggers; typed HTML is shown as text
- [x] Toolkit links present
- [x] All five Electives finish, award XP once, and leave the Canvas score at 0
- [x] "Back to your lesson" returns to the right page
- [x] Lesson 1.2 games, branching tabletop, and badges work
- [x] Lesson 1.3 games, record checks, branching scenario, and badges work
- [x] Lesson 1.4 games, Prompt Forge retries, and embedded Context Lab work
- [x] Lesson 1.5 games, Kotter sequencing, and branching scenario work
- [x] Module 1 Checkpoint draws 2 questions per lesson plus 5 capstones
- [x] SEE Lenses rule out a wrong answer, once each per attempt
- [x] Lessons unlock in order in the student copy; all open in the review copy
- [x] Full student run completed through real controls, with a mid-course relaunch
- [x] Lessons lock in order when the prototype flag is off
- [x] Questions draw evenly across outcomes (one each for six outcomes, two each for three; five outcomes get one each plus one extra at random)
- [x] Scoring and feedback correct on 4 test attempts
- [x] Retake cannot lower the score

## SCORM (mock player)
- [x] API found through the parent frame
- [x] Score, status, location, suspend data, session time, and exit sent
- [x] Below 80% stays `incomplete`; 80% or above reports `passed`
- [x] Relaunch restores progress and page
- [x] Worst-case saved data under 2,000 of 4,096 characters, and it survives relaunch
- [x] Seven academic honors award correctly; older badges disappear without affecting progress
- [x] Oversized saves are refused rather than cut off; older saves upgrade
- [x] Failing the final stays `incomplete` even when the overall score reaches 80
- [x] No score is sent until a Mission Check is taken
- [x] Manifest valid, flat ZIP, all files present

## Accessibility
- [x] axe clean on all pages
- [x] Reflow to 320px
- [ ] Screen reader pass
- [ ] Full keyboard-only pass by a person

## Canvas sandbox (your test)
- [ ] ZIP imports and launches
- [ ] Layout fits the Canvas frame
- [ ] Keyboard works inside the embed
- [ ] Score of 80 or higher reaches the gradebook (10% per lesson, 50% final)
- [ ] Score below 80 reaches the gradebook and retake raises it
- [ ] Canvas does not mark the module passed on score alone: perfect lessons plus a 60% Checkpoint must not show as passed (see the mastery score note below)
- [ ] Leaving and returning resumes in the right place
- [ ] YouTube video plays
- [ ] Toolkit links open in a new tab from Canvas
- [ ] Myth Buster "Print a handout" works from Canvas
- [ ] "Download my notes" and "Copy prompt" work

**Mastery score note:** the manifest no longer sets a mastery score, so the course's own status decides pass or fail. Canvas should not change that status based on score alone. Confirm this with the test above.

## Full test run, November 5, 2026 (mock LMS, `tests/full-run.js`)

- [x] All 86 lesson pages, 5 Electives, Electives hub, Toolkit, campus map, Glossary, and Help: 0 axe violations
- [x] 17 games, 5 Electives, 6 graded assessments played through their real controls, with 0 failures
- [x] Failing, near-miss, retake, and best-score behavior; lessons stay locked until the prior mission clears
- [x] Relaunch restores progress; largest save seen 1,608 of 4,096 characters
- [x] 40 draws per assessment: right length, no repeats, every outcome covered
- [x] 93 views at 320px with no sideways scrolling
- [x] Spot check with real keys: Tab, Enter, Space, and Escape on the Checkpoint and Glossary
- [x] Mastery score removed from the manifest, so a 60% Checkpoint can't pass on score alone (confirm in Canvas)
- [x] Answer options rebalanced: the longest option is correct in 20 of 93 single-answer questions, down from 79
- [ ] Not done: real Canvas, screen reader, full human keyboard run
