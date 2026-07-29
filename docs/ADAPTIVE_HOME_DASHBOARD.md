# Task 019 — Adaptive Home Dashboard

The YACASI home screen now responds to learner evidence.

## Dashboard sections
- selected Language World
- accumulated XP
- missions completed
- observed-skill progress
- personalized recommended practice
- tracked skill confidence
- continue-world entry point

## Progress wording
The percentage shown is NOT a claim that the learner has mastered that percentage of a language.

It is an average confidence score across skills YACASI has actually observed.

This distinction matters because YACASI should not create fake precision around language fluency.

## Recommendation engine
The dashboard reads the persistent Learner Profile from Task 018 and uses the adaptive recommendation engine to surface the highest-priority next practice.

## Bidirectional support
The dashboard is language-direction aware:
- Spanish learners see Spanish World and Sofia.
- English learners see English World and Alex.

## Refresh behavior
The dashboard reloads learner memory whenever the home screen regains focus, allowing new mission evidence to update the view.
