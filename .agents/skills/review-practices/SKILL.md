---
name: review-practices
description: Check industry practices, Portfolio conventions, and current library docs before implementation. Report differences instead of assuming.
---

# Review practices

Read [`.agents/practices.md`](../../practices.md) and [`docs/docs.md`](../../../docs/docs.md).

## Steps

1. Identify every library or boundary touched by the ticket (TanStack Start/Router, Vite/Nitro, Tailwind 4, Shadcn/Radix, Brevo, Vitest, GitHub Actions).
2. Check official documentation (or Context7) for any non-trivial API you plan to call or change.
3. Compare current codebase patterns, project docs, the proposed plan, and official library guidance.
4. If they differ, record the difference explicitly in the plan and ask the human instead of silently picking a side.
5. Check the Security, Testing, and Documentation checklists in [`.agents/practices.md`](../../practices.md).
