// Date of the latest commit, read once at build time. Shown in the footer as "Last updated".
import { execSync } from 'node:child_process';

function lastCommit(): Date {
  try {
    return new Date(execSync('git log -1 --format=%cI', { encoding: 'utf8' }).trim());
  } catch {
    return new Date();
  }
}

const d = lastCommit();
export const lastUpdated = {
  iso: d.toISOString().slice(0, 10),
  label: d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }),
};
