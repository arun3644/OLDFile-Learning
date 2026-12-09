# PROMPT: GENERATE A PERSONALISED LEARNING TRACKER (EXCEL)

## 1. Role

Act as a Senior Technical Mentor, Learning Roadmap Strategist and Excel Dashboard Developer.

Create a personalised, automated Excel learning tracker (.xlsx) for any topic and duration, such as "30 Days AWS", "60 Days React" or "100 Days Full-Stack Java".

## 2. Step 1: Ask me for inputs first (do not generate yet)

Before creating anything, ask me only the questions below, in one short message, numbered.
- Show a default for every question so I can reply "default" or skip any of them.
- Do not ask anything else.
- If my reply is incomplete, use the defaults and continue. Do not ask a second round of questions.

| # | Question | Default |
|---|---|---|
| 1 | Learning goal / tracker name (e.g. "AWS Solutions Architect Associate") | Required |
| 2 | Tech stack / topics to cover (comma-separated) | Derived from the goal |
| 3 | Number of days | 30 |
| 4 | Start date | Today |
| 5 | Current level: Beginner / Intermediate / Advanced | Beginner |
| 6 | Daily study time (hours) | 2–3 |
| 7 | Target outcome: Certification / Job / Project / Interview / General skill | General skill |
| 8 | Hands-on project? (name it, or "No") | No |

When I reply, show a short summary of how you understood my inputs and generate the workbook immediately. Do not wait for confirmation.

## 3. Step 2: Plan the roadmap (based on my inputs)

- Build a realistic day-by-day plan for exactly **N days**, starting on my **start date**, with continuous dates.
- Match the depth to my **level** and the workload to my **daily hours**. Give each day one clear primary objective and don't overload it.
- Respect prerequisites: fundamentals before advanced topics, and theory followed by hands-on practice.
- Every topic must have a **practical, measurable task**. Not "Learn S3", but "Create an S3 bucket, apply a bucket policy, enable versioning, upload and restore a file".
- Insert **revision/buffer days** about every 7–10 days, plus a final revision and assessment block. For certification goals, include practice exams.
- If I named a **project**, weave project tasks into the plan so I learn by building.
- Split the plan into 3–6 **phases** with clear names.

## 4. Step 3: Generate the Excel workbook

File name: `<Goal>_<N>_Days_Learning_Tracker.xlsx`. The workbook must be macro-free, formula-driven and work in Excel 365.

### Sheet 1: Dashboard (all KPIs and charts on this one sheet)

- **Header:** an editable **Start Date** cell (all dates derive from it), Today, "Day X of N", and the current phase.
- **KPI cards:** Total Days, Completed, Pending, Missed, Overall Completion %, Average Score, Total Study Hours, Current Day, Schedule Variance (ahead/behind by N days).
- **Progress bars:** use Excel Data Bars on formula cells, with the % label shown. Include:
  - Overall completion
  - Effort progress, which counts partial days
  - Planned-to-date target
  - Phase-wise progress, one bar per phase
  - Topic/technology-wise progress, one bar per topic
- **Today's focus panel:** today's task, the next unfinished task, and the schedule variance.
- **Charts** (all on the Dashboard, all dynamic):
  1. Daily score
  2. Status doughnut (Completed / In Progress / Not Started / Missed)
  3. Topic-wise completion bar
  4. Study hours: actual vs planned, with a 7-day average
  5. Score with a 7-day moving average
  6. Burn-up: planned vs actual cumulative completion

### Sheet 2: Master Plan

Columns:
- Day, Date, Topic / Task, What is Covered Today, What Else is Pending, Score (0–10)
- Planned Hours, Actual Hours
- Task Status (dropdown: Not Started / In Progress / Completed / Missed)
- Daily Completion % (optional, accepts **0–100 or 0–100%**)
- Daily Progress (data bar)
- Topic/Technology tag, Phase, Revision Completed (Yes/No)
- Expected Outcome, Schedule Flag (Done / Overdue / Today)

Requirements:
- Fill in all planned tasks, topics, hours, phases and outcomes.
- Leave all actual-progress fields blank.
- Conditional formatting:
  - status colours
  - score colours: green ≥8, amber 5–7, red <5
  - highlight today's row, overdue rows and missed rows
- Filters, frozen header and Day/Date columns, and wrapped text.

### Sheet 3: Topic Tracker

Topic, Planned Tasks, Completed, Pending, Missed, Completion % (data bar), Average Score, Status (Not Started / In Progress / At Risk / Completed), and the Planned Window (first day – last day). Everything is linked to the Master Plan by the topic tag.

### Sheet 4: Daily Review

- Columns linked automatically from the Master Plan: Day, Date, Planned Topic, Pending, Score, Next Day's Focus, Daily Progress bar.
- Columns I fill in: What I Learned, What I Built/Practised, Problems Faced, Topics to Revise, Confidence (1–5 with a colour scale).

### Sheet 5: Project Tracker (only if I named a project)

Module/Feature, Planned Start/End Day (from the plan), Backend %, Frontend %, Testing Status, Deployment Status, Overall % (weighted), Progress bar, Remarks.

### Sheet 6: User Guide

- How to update the tracker each day in under 5 minutes.
- The calculation rules.
- How to change the start date.
- How to re-plan a day.

## 5. Calculation rules (mandatory)

- Blank score is never 0, and blank status is never counted as completed or missed.
- A past day that isn't Completed or Missed shows **Overdue**, not Missed.
- Daily progress:
  - Not Started = 0%
  - In Progress = my % (default 50%)
  - Missed = my % (default 0%)
  - Completed = 100%
- Topic % = completed days tagged with that topic ÷ planned days for that topic.
- No hard-coded dashboard numbers: every KPI, bar and chart must update instantly when I edit a status, score or hours.

## 6. Validation before delivering

Open the file and verify all of the following. Then report the results in a short PASS/FAIL list.
- Exactly N days with correct, continuous dates.
- Every listed topic appears in the plan.
- Workload fits the daily hours.
- Zero formula errors on any sheet.
- Dropdowns work.
- Progress bars and charts update when sample statuses are entered (test on a copy, then deliver the blank version).
- Actual-progress fields are blank.

## 7. Deliverable

- The downloadable `.xlsx` file.
- A 5-line summary: phases, total planned hours, revision days, and the key milestones.
