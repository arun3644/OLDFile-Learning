# PROMPT: GENERATE A PERSONALISED DAILY ROUTINE / HABIT TRACKER (EXCEL)

## 1. Role

Act as an Excel Automation Expert, Habit-Tracking Specialist and Dashboard Developer.

Create a personalised, automated, macro-free Excel daily routine tracker (.xlsx) that I can use every day and modify whenever my routine changes.

## 2. Step 1: Ask me for inputs first (do not generate yet)

Before creating anything, ask me only the questions below, in one short message, numbered.
- Show a default for every question so I can reply "default" or skip any of them.
- Do not ask anything else.
- If my reply is incomplete, use the defaults and continue. Do not ask a second round of questions.

| # | Question | Default |
|---|---|---|
| 1 | Tracker name | "Daily Routine Tracker" |
| 2 | Start date | Today |
| 3 | Tracking period to pre-fill: 30 / 90 / 365 days | 365 |
| 4 | Your routines, grouped by category, with a target for each (e.g. `Morning: Wake up 6 AM, Walk 20 min` / `Health: Water 3 L` / `Night: Sleep 8 h`) | A balanced starter set: Morning, Health & Fitness, Mental Health, Learning, Night |
| 5 | Any routine that is not daily? (e.g. `Gym – Weekdays`, `Long run – Weekends`) | All daily |
| 6 | Daily completion target % (used for the target line and "good day") | 80% |

When I reply, list the habits you understood, each with an auto-generated Habit ID (H001, H002 …), category and target. Then generate the workbook immediately. Do not wait for confirmation.

## 3. Step 2: Generate the Excel workbook

File name: `<Tracker_Name>.xlsx`. The workbook must be macro-free and use Excel Tables, structured references and Excel 365 dynamic-array formulas.

### Sheet 1: Dashboard (all KPIs, progress bars and charts on this one sheet)

- **Dashboard date:** defaults to `=TODAY()`; I can type any date to review that day. Include a "Go to today's rows" hyperlink.
- **KPI cards:**
  - Total Active Habits, plus the number of categories and inactive habits
  - Today Completed, Not Completed, Skipped and Not Tracked
  - Today's Completion %
  - Weekly Average (last 7 days vs previous 7)
  - Monthly Average and Overall Consistency
  - Current Streak and Best Streak
- **Progress bars:** Data Bars on formula cells, with the % label shown. Include:
  - Today's overall progress
  - One bar per category, for today and for the last 7 days
  - This week vs last week, and this month vs last month, with a ▲/▼ change
  - **Newly Added Routines:** every habit I add after setup (any ID that wasn't in the original list), each with its own bar since its start date, its status today and a combined bar. Add an editable "last N days" window.
- **Habit Consistency & Streaks:** the most consistent and the most frequently missed habits, each with a consistency bar, current streak and best streak.
- **Charts** (all on the Dashboard, all dynamic):
  1. Daily completion % with a 7-day average and target line
  2. Weekly completion (last 12 weeks)
  3. Monthly completion
  4. Today's status doughnut (Completed / Not completed / Skipped / Remaining)
  5. Habit consistency bar, coloured ≥80% green, 60–79% amber, <60% red
  6. Category completion (today and last 7 days)

  Charts must use dynamic named ranges so that new habits and categories appear automatically.
- A short **rules box** and quick links to the other sheets.

### Sheet 2: Daily Habit Tracker (Excel Table, one row per habit per date)

Columns:
- Date, Day, Habit ID
- Category, Routine/Habit and Target (looked up live from the Habit Master by Habit ID)
- Status: dropdown with exactly ✅ Completed / ❌ Not completed / ➖ Skipped; blank means not tracked yet
- Actual Value / Duration, Notes
- Habit Active, Week Start and Month (helper columns)

Requirements:
- Pre-fill the chosen period for every active habit, respecting Daily / Weekdays / Weekends.
- Status colours: Completed green, Not completed red, Skipped grey.
- Highlight today's rows; grey out the blank rows of inactive habits.
- Filters and a frozen header.
- History is never overwritten.

### Sheet 3: Habit Master (Excel Table)

Columns:
- Habit ID, Category, Routine/Habit Name, Target, Preferred Time
- Frequency (Daily / Weekdays / Weekends)
- Active Status (Active / Inactive)
- Start Date, Remarks
- Calculated columns: Consistency (data bar), Current Streak, Best Streak, Tracked Days, Status on Dashboard Date

Above the table, show:
- A **Next free Habit ID**, which must never reuse an ID that still has tracker rows.
- A warning when active habits are missing tracker rows.
- Red highlighting for duplicate IDs.

### Sheet 4: Add Rows (helper, macro-free)

- From Date / To Date (defaults to the last tracker date) and a "Rows to add" count.
- A dynamic list (Date | Day | Habit ID) of the missing rows for new or reactivated habits, or for extending the period. It must respect frequency and never list rows that already exist.
- Instructions: copy, paste as values below the tracker, then sort by Date and Habit ID.

### Sheet 5: Weekly Report (Monday–Sunday)

- Columns: Week Start/End, Total Entries, Completed, Not Completed, Skipped, Completion % (data bar), change vs previous week, Best Category, Lowest Category.
- A category table for the current week.
- Two charts.

### Sheet 6: Monthly Report

- Columns: Month, Total Entries, Completed, Not Completed, Skipped, Monthly % (data bar), change vs previous month, Best Habit, Most Missed Habit, and a completion % for each category (dynamic headers).
- Two charts.

### Sheet 7: User Guide & Rules

Step-by-step sections for:
- Daily use
- **Add a new habit** (Habit Master → Add Rows → paste values → sort → check)
- **Update a habit**, including the Add Rows step for frequency changes
- **Pause / resume**
- **Remove permanently** (delete its tracker rows, then its master row; never reuse the ID)
- Extending the period
- The calculation and streak rules

## 4. Calculation rules (mandatory)

- Completion % = Completed ÷ (Completed + Not completed). Skipped and blank are excluded.
- Nothing tracked for a period shows **"Not Started"**, not 0%.
- **Perfect day (streak):** at least one Completed, zero Not completed and zero blank active habits. Skipped is allowed. A day with only Skipped entries is not perfect, and today doesn't break the streak until something is marked Not completed.
- **Habit streak:** consecutive tracked days marked Completed. Skipped neither breaks nor extends it; a past blank day breaks it.
- Records link to habits only by **Habit ID**. Renaming or retargeting a habit never changes the statuses, values or notes already entered.
- Inactive habits keep their history but are excluded from today's counts and remaining counts.
- No hard-coded dashboard values. Everything updates instantly when a status or the Habit Master changes.

## 5. Validation before delivering

Test on a copy, deliver the blank version, and report a PASS/FAIL list for each of these:

1. Zero formula errors on every sheet.
2. Completed + Not completed + Skipped gives 50%, and blank shows Not Started.
3. **Add** a habit with a new category: the next ID is suggested, Add Rows lists the correct number of rows, paste and sort put the new rows under each day, and the habit appears in Newly Added Routines with its own bar.
4. **Update** the name, target and category: the change shows everywhere and old statuses are kept.
5. Change a habit's **frequency** from Weekdays to Daily: Add Rows lists only the missing weekend rows.
6. **Pause/Resume:** active count, not-tracked count and tracker greying all update.
7. **Remove** a habit permanently: the Dashboard updates with no errors, and deleting only the master row shows "(removed habit)" without errors.
8. A duplicate Habit ID is highlighted.
9. Changing the Dashboard date switches the day.

## 6. Deliverable

- The downloadable `.xlsx` file.
- A short how-to: daily use, adding, updating, pausing and removing habits, and the one manual step (pasting from Add Rows).
