// How many stars the app has on GitHub, asked when the site is built. GitHub limits
// anonymous requests, so a build that gets no answer shows the last number set here.
const LAST_KNOWN = 404

let answer: Promise<string> | undefined

export function stars(): Promise<string> {
  return (answer ??= ask())
}

async function ask() {
  let count = LAST_KNOWN
  try {
    const response = await fetch('https://api.github.com/repos/dqhieu/Silica', {
      headers: { 'user-agent': 'silicaeditor-com' },
      signal: AbortSignal.timeout(5000),
    })
    const repo = (await response.json()) as { stargazers_count?: unknown }
    if (typeof repo.stargazers_count === 'number') count = repo.stargazers_count
  } catch {
    // Keep the last known number.
  }
  return count < 1000 ? String(count) : `${(count / 1000).toFixed(1)}k`
}
