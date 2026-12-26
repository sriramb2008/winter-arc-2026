# Winter Arc 2026 — Marks Calculator

A Python program that takes marks for five subjects and displays the total, average and grade.

## Run

Use Python 3 and run:

```bash
python marks.py
```

Enter a name and five marks between 0 and 100. Invalid entries are requested again.

## Grading

The calculator applies the NPRCET R-2025 NPTEL credit mapping in section 4.8.3 to the average as a demonstration. It uses O from 90, A+ from 80, A from 70, B+ from 60, B from 50 and C from 40. Below 40 it returns U. Actual course grading may use relative grading.

Source: [NPRCET Regulations](https://nprcet.edu.in/regulation.php), B.E Regulation, UG - B.E- Regulations R-2025, section 4.8.3. The direct PDF link may be unavailable on the college website.

## Changes from the starter

- Added validation for non-numeric marks and marks outside 0–100.
- Applied the published NPRCET NPTEL credit grade bands.
- Formatted totals and averages to two decimal places.

## Test

Marks 90, 85, 80, 75 and 70 give a total of 400 and an average of 80. The revised mapping returns A+.

## Credit

Credit: starter code from Claude (AI), as provided in the activity instructions. Implementation and documentation assistance: OpenAI Codex.
