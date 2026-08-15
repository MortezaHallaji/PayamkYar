# Work Logs

Every sub-agent records the work it does here so the master-agent (and the owner)
can see progress and know what remains.

## Rules
- Each agent writes to its own subfolder: `logs/<agent-name>/`.
- Each day gets **one file per agent**, named by date: `YYYY-MM-DD.md`.
  Example: `logs/backend-agent/2026-08-15.md`.
- **Append** new entries to the day's file; do not overwrite previous entries.
- Use the entry template below for each unit of work.

## Subfolders
- `logs/database-agent/`
- `logs/backend-agent/`
- `logs/frontend-agent/`
- `logs/security-agent/`
- `logs/master-agent/`

## Entry template
```md
## <HH:MM> — <short title of the task>
**Status:** done | in-progress | blocked
**What I did:** <1–3 sentences>
**Files touched:** <paths>
**Decisions / assumptions:** <anything the master-agent should know>
**Next / handoff:** <what remains, or which agent should pick it up>
```

The master-agent maintains the overall roadmap and remaining-work checklist in
`logs/master-agent/ROADMAP.md`.
