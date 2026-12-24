#!/usr/bin/env node
/**
 * PreToolUse(Bash) — refuses commands that would bypass the quality gates,
 * rewrite shared history, leak secrets or touch production without a review.
 */
import { block, readHookInput } from './lib.mjs'

const input = await readHookInput()
const cmd = String(input?.tool_input?.command ?? '')

const RULES = [
  [
    // Within one git command (not prose that merely mentions the flag).
    /\bgit\s+(commit|push|merge|rebase|am|cherry-pick)\b[^|;&\n]*(--no-verify\b|\s-n\b)|\b(LEFTHOOK|HUSKY)=0\b/,
    'Bypassing git hooks is forbidden. Fix the failing check instead.',
  ],
  [
    /\bgit\s+push\b[^|;&]*(--force(?!-with-lease)|\s-f\b)/,
    'Force push is forbidden. Use --force-with-lease on your own feature branch only.',
  ],
  [
    /\bgit\s+push\b[^|;&]*[\s:](main|master)(?=\s|$|;|&)/,
    'Pushing to main is forbidden. Push a feature branch and open a PR.',
  ],
  [
    /\bgit\s+(reset\s+--hard|clean\s+-[a-z]*f|checkout\s+--\s+\.(?=\s|$)|restore\s+\.(?=\s|$))/,
    'Destructive git command: ask the user first, explaining what will be lost.',
  ],
  [
    /\bgh\s+pr\s+merge\b/,
    "Merging PRs is the user's decision. Ask them to merge after CI is green.",
  ],
  [
    /\bgh\s+repo\s+delete\b|\bgh\s+api\b.*-X\s*DELETE/,
    'Deleting GitHub resources is forbidden from the agent.',
  ],
  [
    // Only an actual CLI invocation (start of command or after ; & | &&), not "vercel.json".
    /(^|[;&|]\s*|\b(npx|exec|dlx)\s+)vercel(\s+[^;&|]*)?\s(--prod\b|promote\b|rollback\b|remove\b|rm\b)/,
    'Production deploys happen through main + CI. Do not deploy prod from the CLI.',
  ],
  [
    /\bvercel\s+env\s+(add|rm|pull)\b/,
    "Managing Vercel env vars is the user's job (secrets). Ask them.",
  ],
  [
    /\b(cat|type|less|more|head|tail|bat|Get-Content)\s+(-\S+\s+)*["']?[^\s|;&<>"']*\.env(?!\.example)(\.\w+)?["']?(?=\s|$|;|&|\|)/,
    'Reading .env files is forbidden: they hold secrets.',
  ],
  [
    // Global installs (e.g. installing pnpm itself in the CI image) are fine.
    /\b(npm|yarn)\s+(i|install|add)\b(?![^|;&\n]*\s(-g|--global)\b)/,
    'This repo uses pnpm. Use `pnpm add` / `pnpm install`.',
  ],
  [/\brm\s+-rf?\s+(\/|~|\.\s*$|\*)/, 'Refusing a broad recursive delete.'],
  [/curl[^|]*\|\s*(ba)?sh|iwr[^|]*\|\s*iex/, 'Piping remote scripts into a shell is forbidden.'],
]

for (const [pattern, reason] of RULES) {
  if (pattern.test(cmd))
    block(`⛔ Blocked by .claude/hooks/guard-bash.mjs — ${reason}\nCommand: ${cmd}`)
}
