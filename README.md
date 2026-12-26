# Winter Arc 2026 — Marks Calculator

A Python program that takes marks for five subjects and displays the total, average and grade.

## Run

Use Python 3 and run:

```bash
python marks.py
```

Enter a name and five marks between 0 and 100. Invalid entries are requested again.

## Grading

The example thresholds in marks.py are O ≥ 90, A ≥ 75 and B ≥ 50. Lower averages receive Fail. Update GRADE_O, GRADE_A and GRADE_B to match your college's actual grading rules.

## Changes from the starter

- Added validation for non-numeric marks and marks outside 0–100.
- Made the grade thresholds configurable.
- Formatted totals and averages to two decimal places.

## Test

A sample run with marks 90, 85, 80, 75 and 70 produced a total of 400, an average of 80 and grade A. Invalid input was also rejected.

## Credit

Credit: starter code from Claude (AI), as provided in the activity instructions. Implementation and documentation assistance: OpenAI Codex.
