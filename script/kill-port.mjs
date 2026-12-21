import { execSync } from 'child_process';

const port = process.argv[2] || '3000';

try {
    // macOS / Linux: find and kill PID using the given port
    const pid = execSync(`lsof -ti tcp:${port}`, { encoding: 'utf8' }).trim();
    if (pid) {
        execSync(`kill -9 ${pid}`);
        console.log(`Killed process ${pid} on port ${port}`);
    }
} catch {
    // Port not in use — nothing to kill, that's fine
}
