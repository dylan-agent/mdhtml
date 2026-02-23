import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { readFile, unlink } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const execFileAsync = promisify(execFile);
const __dirname = dirname(fileURLToPath(import.meta.url));
const CLI = join(__dirname, '..', 'src', 'cli.js');
const FIXTURE = join(__dirname, 'fixtures', 'sample.md');

describe('mdhtml CLI', () => {
  it('prints usage and exits 1 when no args given', async () => {
    try {
      await execFileAsync('node', [CLI]);
      assert.fail('should have exited with code 1');
    } catch (err) {
      assert.equal(err.code, 1);
      assert.match(err.stderr, /Usage:/);
    }
  });

  it('exits 1 when input file does not exist', async () => {
    try {
      await execFileAsync('node', [CLI, 'nonexistent.md']);
      assert.fail('should have exited with code 1');
    } catch (err) {
      assert.equal(err.code, 1);
      assert.match(err.stderr, /not found/i);
    }
  });

  it('prints HTML to stdout when no output path given', async () => {
    const { stdout } = await execFileAsync('node', [CLI, FIXTURE]);
    assert.match(stdout, /<h1>Hello World<\/h1>/);
    assert.match(stdout, /<strong>bold<\/strong>/);
    assert.match(stdout, /<li>Item 1<\/li>/);
  });

  it('writes HTML to output file when output path given', async () => {
    const outPath = join(__dirname, 'fixtures', 'output.html');
    try {
      const { stdout, stderr } = await execFileAsync('node', [CLI, FIXTURE, outPath]);
      assert.match(stdout, /Converted/);

      const html = await readFile(outPath, 'utf-8');
      assert.match(html, /<h1>Hello World<\/h1>/);
      assert.match(html, /<strong>bold<\/strong>/);
    } finally {
      await unlink(outPath).catch(() => {});
    }
  });
});
