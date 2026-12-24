/** Shared helpers for Claude Code hooks. Hooks receive the tool call as JSON on stdin. */
export async function readHookInput() {
  const chunks = []
  for await (const chunk of process.stdin) chunks.push(chunk)
  const raw = Buffer.concat(chunks).toString('utf8')
  try {
    return JSON.parse(raw)
  } catch {
    return {}
  }
}

/** Exit code 2 blocks the tool call and feeds the reason back to Claude. */
export function block(reason) {
  console.error(reason)
  process.exit(2)
}

export function toPosix(path) {
  return String(path ?? '').replaceAll('\\', '/')
}
