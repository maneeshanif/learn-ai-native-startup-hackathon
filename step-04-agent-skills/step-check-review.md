# Check of step 4 before commit

Checked on 2026-12-25 with the work-checker skill. Pass and fail come from the code's report, [`step-check.md`](step-check.md) (no AI in it, saved unedited). The leads in part 2 are Claude Code's reading: check each one before you act on it.

**Where it ran:** Claude Code in the fork, without `--run` (there is no product yet).

## 1. What the code found

0 exceptions.

## 2. Your AI's review: leads to check yourself

- [ ] **Fork synced.** Not part of the code's check.
- [ ] **Skills and tests.** Three skills in `venture/skills/`, each with `SKILL.md` and `TESTS.md`.
- [ ] **Every rule has an example and a source.** Partly. Business-or-personal rules 4 and 5 and expense-category rule 5 say "no source": they are judgment rules.
- [ ] **Sources checked by you.** Weak. The skill says a verified rule "was accepted by the founder on Claude Code's plain-English summary". You did not read the paragraphs yourself. Corrected: the reply that followed came from an AI accounting assistant, so no qualified accountant has approved the rules (`NOTES.md`, Correction).
- [ ] **A miss and the rewritten description.** "On the first run the first input did not load the skill" (`venture/skills/interview-debrief/TESTS.md`).
- [ ] **No real names or contacts.** The code found no email or phone number; test inputs are marked made up.
- [ ] **NOTES.md.** The "Done when" and "What I would do differently" lines are marked as drafted by Claude Code.
- [ ] **Practice.** "11 of 11" (`NOTES.md`).
- [ ] **Decision log.** The check passed: the main decision is marked as yours.
- [ ] **Reflection.** Three lines from your own answers.

Other leads:

- [ ] **Co-founder talk.** Answered with the AI accounting assistant's order of checks (`NOTES.md`); added to the `business-or-personal` skill.
- [ ] **Second AI review not done.** "Second AI: not done." (`NOTES.md`).

## 3. Not checked

Whether your fork is synced, and whether the rules are right for a real shop.

## 4. Your decisions

- [ ] Before a customer relies on the rules, have the accountant sign off the skill files themselves, with their examples.
