import { spawn, type ChildProcess, type SpawnOptions } from 'node:child_process'

export function spawnTestProcess(
  command: string,
  args: readonly string[] = [],
  options: SpawnOptions = {},
): ChildProcess {
  const child = spawn(command, [...args], {
    stdio: 'ignore',
    ...options,
  })

  if (!child.pid) {
    throw new Error('Failed to spawn test process')
  }

  return child
}

export function spawnDetachedTestProcess(
  command: string,
  args: readonly string[] = [],
  options: SpawnOptions = {},
): ChildProcess {
  const child = spawnTestProcess(command, args, {
    detached: true,
    ...options,
  })
  child.unref()
  return child
}

export function spawnInlineNodeTestProcess(source: string, options: SpawnOptions = {}): ChildProcess {
  return spawnTestProcess(process.execPath, ['-e', source], options)
}

export function spawnDetachedInlineNodeTestProcess(source: string, options: SpawnOptions = {}): ChildProcess {
  return spawnDetachedTestProcess(process.execPath, ['-e', source], options)
}

/**
 * Spawns a detached inline Node process and resolves once its script is running.
 * `spawn` can return while the child is still inside execve, when `/proc/<pid>/cmdline` is empty;
 * a caller that reads the child's identity must wait for this event, never for elapsed time.
 */
export async function spawnRunningDetachedInlineNodeTestProcess(source: string): Promise<ChildProcess> {
  const child = spawnDetachedTestProcess(process.execPath, ['-e', `process.stdout.write('running\\n');\n${source}`], {
    stdio: ['ignore', 'pipe', 'ignore'],
  })
  await new Promise<void>((resolve, reject) => {
    const onData = () => { cleanup(); resolve() }
    const onExit = (code: number | null, signal: NodeJS.Signals | null) => {
      cleanup()
      reject(new Error(`Inline test process exited before running (code ${code}, signal ${signal})`))
    }
    const cleanup = () => { child.stdout!.off('data', onData); child.off('exit', onExit) }
    child.stdout!.once('data', onData)
    child.once('exit', onExit)
  })
  child.stdout!.destroy()
  return child
}

export async function spawnInlineNodeParentWithChild(
  childSource = 'setInterval(() => {}, 1000)',
  opts: { timeoutMs?: number } = {},
): Promise<{ parent: ChildProcess; childPid: number }> {
  const timeoutMs = opts.timeoutMs ?? 2_000
  const parent = spawnInlineNodeTestProcess(
    [
      'const { spawn } = require("node:child_process");',
      `const child = spawn(process.execPath, ["-e", ${JSON.stringify(childSource)}], { stdio: "ignore" });`,
      'console.log(String(child.pid));',
      'setInterval(() => {}, 1000);',
    ].join('\n'),
    { stdio: ['ignore', 'pipe', 'ignore'] },
  )

  const childPid = await new Promise<number>((resolve, reject) => {
    let buffer = ''
    const timer = setTimeout(() => {
      cleanup()
      reject(new Error('Timed out waiting for child pid'))
    }, timeoutMs)

    const cleanup = () => {
      clearTimeout(timer)
      parent.stdout?.off('data', onData)
      parent.off('error', onError)
      parent.off('exit', onExit)
    }

    const onData = (chunk: Buffer) => {
      buffer += chunk.toString()
      const line = buffer.trim().split('\n')[0]?.trim()
      const parsed = line ? Number.parseInt(line, 10) : Number.NaN
      if (Number.isFinite(parsed) && parsed > 0) {
        cleanup()
        resolve(parsed)
      }
    }

    const onError = (error: unknown) => {
      cleanup()
      reject(error)
    }

    const onExit = () => {
      cleanup()
      reject(new Error('Parent exited before emitting child pid'))
    }

    parent.stdout?.on('data', onData)
    parent.once('error', onError)
    parent.once('exit', onExit)
  }).catch((error) => {
    try {
      parent.kill()
    } catch {
      // ignore
    }
    throw error
  })

  return { parent, childPid }
}

export function isPidAlive(pid: number): boolean {
  try {
    process.kill(pid, 0)
    return true
  } catch {
    return false
  }
}

export async function waitForProcessExit(
  pid: number,
  opts: { timeoutMs?: number; intervalMs?: number } = {},
): Promise<boolean> {
  const timeoutMs = opts.timeoutMs ?? 5_000
  const intervalMs = opts.intervalMs ?? 50
  const start = Date.now()

  while (Date.now() - start < timeoutMs) {
    if (!isPidAlive(pid)) return true
    await new Promise((resolve) => setTimeout(resolve, intervalMs))
  }

  return !isPidAlive(pid)
}
