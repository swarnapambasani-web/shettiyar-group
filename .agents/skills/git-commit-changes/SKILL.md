---
name: git-commit-changes
description: >-
  Standard workflow for verifying, staging, and committing changes to Git in
  this Windows PowerShell 5.1 workspace. Use when the user asks to commit
  changes to Git.
---

# Git Commit Workflow

Follow these steps whenever the user asks to commit changes to Git.

## Steps

1. **Verify changes before committing** (when code changed):
   - Run project lint and build checks (e.g., `npm run lint`, `npm run build`) inside the standard sandbox if not already verified after the latest edit.
2. **Inspect working tree & commit style** (sandboxed, read-only):
   - Run `git status -s` to see all modified, added, or untracked files.
   - Run `git log -n 5 --oneline` (if not already known) to match the repository's concise imperative commit message style.
3. **Stage only intended files** (keep command separate; do not chain with `&&` or `;`):
   - Run `git add <path1> <path2> ...` listing only the intended files for the task (avoid blanket `git add -A` when unrelated untracked files, secrets, or generated outputs may exist).
   - If the command fails in the sandbox with `fatal: Unable to create '.../.git/index.lock': Permission denied`, retry only that `git add` command with `BypassSandbox: true` and the identical `toolSummary`.
4. **Commit staged changes** (separate command):
   - Run `git commit -m "<concise imperative summary>"`.
   - If blocked by `.git/index.lock` permission denied in the sandbox, retry only that `git commit` command with `BypassSandbox: true` and the identical `toolSummary`.
5. **Verify the commit** (sandboxed, read-only):
   - Confirm the returned commit hash and summary, or run `git status -s` to verify no intended files were left unstaged.
   - Never run `git push` unless the user explicitly asks to push.
