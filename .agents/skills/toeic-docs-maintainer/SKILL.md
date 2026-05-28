---
name: toeic-docs-maintainer
description: Maintain Codex-friendly project documentation for TOEIC AI Coach, including AGENTS.md, README.md, docs/*.md, and repo skill files. Use when tasks mention docs, AGENTS.md, README, specifications, API docs, schema docs, prompt docs, task backlog, or improving Codex instructions.
---

# TOEIC Docs Maintainer

Use this skill when updating project documentation or Codex guidance.

## Read First

For docs-only work, inspect:

- `AGENTS.md`
- `README.md`
- `docs/CODEX_AGENT_GUIDE.md`
- All docs that may be affected by the requested change.
- `.agents/skills/*/SKILL.md` if skill behavior is affected.

## Documentation Roles

Use `AGENTS.md` for durable repo rules:

- Tech stack.
- Product invariants.
- Security rules.
- Commands.
- Definition of done.

Use `README.md` for human onboarding:

- Product overview.
- MVP scope.
- Commands.
- Documentation map.
- Repo skill list.

Use `docs/*.md` for source-of-truth specs:

- Product scope.
- Coding rules.
- Database schema.
- API contracts.
- AI prompt contracts.
- Seed data rules.
- UI/UX rules.
- Testing checklist.
- Task backlog.

Use `.agents/skills/*/SKILL.md` for repeatable workflows:

- Clear trigger description.
- Focused workflow.
- Specific non-negotiables.
- Completion checklist.

## Workflow

1. Locate the source of truth:
   - Product behavior belongs in product/spec docs.
   - API request/response behavior belongs in `API_SPEC.md`.
   - Data models belong in `DATABASE_SCHEMA.md`.
   - Prompt shape belongs in `AI_PROMPTS.md`.
   - Agent behavior belongs in `AGENTS.md` or skills.

2. Remove contradictions:
   - Align status enums.
   - Align route names.
   - Align schema fields.
   - Align security and answer-hiding rules.

3. Keep agent instructions practical:
   - Prefer short enforceable rules.
   - Avoid vague advice.
   - Move long workflows from `AGENTS.md` into skills.
   - Keep skill descriptions specific and trigger-friendly.

4. Preserve project constraints:
   - pnpm only.
   - Approved stack only.
   - Local vocabulary data is source of truth.
   - No answer leakage before submit.
   - Vietnamese learner-facing explanations.
   - English TOEIC content.

5. Verify:
   - Links and filenames are correct.
   - Docs agree with each other.
   - New docs are listed in `README.md` when important.
   - Skill frontmatter has `name` and `description`.

## Style Rules

- Prefer clear headings.
- Prefer concise bullets.
- Use fenced code blocks for commands and JSON.
- Use consistent enum spelling.
- Avoid duplicating long content across many docs.
- If docs are changed because code changed, mention both in the final summary.

## Completion Checklist

- `AGENTS.md` remains concise.
- `README.md` has the current docs map.
- Affected specs are aligned.
- Skills have useful descriptions.
- No TODO template text remains.
- Validation commands were run when applicable, or skipped with a reason.
