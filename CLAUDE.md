# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a new project using **BMAD Method v6.0.0-alpha** (Build More, Architect Dreams) - an AI-driven agile development framework with specialized agents and guided workflows.

## BMAD Agents (Slash Commands)

Use these slash commands to activate specialized agents:

| Command | Agent | Use Case |
|---------|-------|----------|
| `/bmad:bmm:agents:quick-flow` | Barry (Quick Flow) | Bug fixes, small features (Level 0-1) |
| `/bmad:bmm:agents:pm` | John (Product Manager) | PRD creation, epics & stories (Level 2+) |
| `/bmad:bmm:agents:analyst` | Analyst | Requirements analysis and research |
| `/bmad:bmm:agents:architect` | Architect | System architecture design |
| `/bmad:bmm:agents:dev` | Developer | Implementation |
| `/bmad:bmm:agents:sm` | Scrum Master | Sprint planning, retrospectives |
| `/bmad:core:agents:bmad-master` | BMad Master | Task orchestration, workflow management |

## Project Scale Levels

Choose workflow based on project complexity:

- **Level 0-1** (1-10 stories): Use Quick Flow → `/bmad:bmm:agents:quick-flow`
- **Level 2** (5-15 stories): Use PM for PRD → `/bmad:bmm:agents:pm`
- **Level 3-4** (12+ stories): Full BMad Method with PRD + Architecture

## Output Paths

- Planning artifacts: `_bmad-output/planning-artifacts/`
- Implementation artifacts: `_bmad-output/implementation-artifacts/`
- Long-term documentation: `docs/`

## Key Workflows

When activated, agents provide menus. Common triggers:
- `TS` - Create Tech Spec (Quick Flow)
- `QD` - Quick Dev implementation
- `PR` - Create PRD
- `ES` - Create Epics & Stories
- `WS` - Workflow Status

## Important Files

- `bmad.yaml` - BMAD configuration
- `_bmad/` - Agent definitions, workflows, resources
- `.claude/commands/bmad/` - Slash command launchers
