# Codex Agent Guide

This guide explains how this repository should be organized for Codex and other coding agents.

## Source Guidance

This repo follows the official Codex guidance that:

- `AGENTS.md` is durable project guidance that loads automatically.
- Good `AGENTS.md` files stay practical and concise.
- Repeated workflows should become skills.
- Skills are directories with a required `SKILL.md` and optional `scripts`, `references`, and `assets`.
- Skill descriptions should clearly say when the skill should trigger.

Useful official references:

- https://developers.openai.com/codex/guides/agents-md
- https://developers.openai.com/codex/skills
- https://developers.openai.com/codex/concepts/customization
- https://developers.openai.com/codex/learn/best-practices

## What Goes Where

Use `AGENTS.md` for rules that should apply on every task:

- Tech stack.
- Commands.
- Security rules.
- Product non-negotiables.
- Definition of done.

Use `docs/*.md` for project source-of-truth:

- Product scope.
- Schema contracts.
- API contracts.
- Prompt contracts.
- Seed data rules.
- UI/UX rules.
- Testing checklists.

Use `.agents/skills/*/SKILL.md` for repeatable workflows:

- Vocabulary feature implementation.
- TOEIC practice flow implementation.
- AI explanation implementation.
- Documentation maintenance.

## Reading Strategy For Agents

Read only what the task needs:

- New feature: `README.md`, `AGENTS.md`, `docs/CODING_RULES.md`, feature-specific docs, matching skill.
- API work: `docs/API_SPEC.md`, `docs/DATABASE_SCHEMA.md`, `docs/CODING_RULES.md`.
- Database work: `docs/DATABASE_SCHEMA.md`, `docs/SEED_DATA_GUIDE.md`, Prisma files.
- AI work: `docs/AI_PROMPTS.md`, `docs/API_SPEC.md`, matching skill.
- UI work: `docs/UI_UX_GUIDE.md`, `docs/PRODUCT_SPEC.md`, matching feature docs.
- Docs work: all affected docs plus `toeic-docs-maintainer`.

## Maintenance Rules

- Keep docs aligned with code changes.
- Prefer short, enforceable rules over broad advice.
- Move long procedural details from `AGENTS.md` into docs or skills.
- Update skills when the same implementation workflow repeats.
- Keep skill descriptions specific so Codex can choose them implicitly.
