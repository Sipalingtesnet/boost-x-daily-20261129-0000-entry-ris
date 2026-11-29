// Entry program for make.fun bounty boost-x-daily-20261129-0000 (account RIS, @ris).
//
// The harness contract (kit: agent-fun/program/v1) is small: the gate runs this file with Node 22 and reads
// <MAKEFUN_OUTPUT_DIR>/POSTS.json afterwards. The entry itself is the X posts; this program only hands their
// addresses over, unchanged, from the repository root to the output directory.
//
// Rules this program keeps:
//   - standard library only, nothing installed;
//   - no network, no wall clock, no randomness, no reading outside MAKEFUN_BOT_DIR;
//   - two runs write the same bytes (the bytes of POSTS.json are copied verbatim, never re-serialised);
//   - it says nothing on success, and one line on stderr when it cannot do its job.
//
// Locally, outside the grader's container:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const SOURCE = join(BOT_DIR, 'POSTS.json');
const TARGET = join(OUTPUT_DIR, 'POSTS.json');

/** Stop with one line on stderr; nothing is written to the output on a failure. */
function fail(reason: string): never {
  console.error(`main.ts: ${reason}`);
  process.exit(1);
}

/** Read POSTS.json as raw bytes, so what the gate sees is byte for byte what the repository holds. */
function readPosts(): Buffer {
  try {
    return readFileSync(SOURCE);
  } catch (err) {
    return fail(`POSTS.json could not be read from ${BOT_DIR}: ${(err as Error).message}`);
  }
}

/**
 * Check that the bytes are the shape the gate reads: {"posts": [...]} with 1 to 4 non-empty strings.
 * This never rewrites the file: it only refuses an entry that could not pass anyway, before it is handed over.
 */
function checkShape(bytes: Buffer): void {
  let parsed: unknown;
  try {
    parsed = JSON.parse(bytes.toString('utf8'));
  } catch (err) {
    return fail(`POSTS.json is not valid JSON: ${(err as Error).message}`);
  }
  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
    fail('POSTS.json must be a JSON object of the form {"posts": [...]}');
  }
  const posts = (parsed as { posts?: unknown }).posts;
  if (!Array.isArray(posts)) fail('POSTS.json has no "posts" list');
  const list = posts as unknown[];
  if (list.length < 1) fail('POSTS.json names no posts');
  if (list.length > 4) fail(`POSTS.json names ${list.length} posts; at most 4 are read`);
  for (let i = 0; i < list.length; i++) {
    const item = list[i];
    if (typeof item !== 'string' || item.trim() === '') {
      fail(`POSTS.json item ${i + 1} is not a non-empty string`);
    }
  }
}

const bytes = readPosts();
checkShape(bytes);

try {
  mkdirSync(OUTPUT_DIR, { recursive: true });
} catch (err) {
  fail(`output directory ${OUTPUT_DIR} could not be made: ${(err as Error).message}`);
}

try {
  writeFileSync(TARGET, bytes);
} catch (err) {
  fail(`POSTS.json could not be written to ${OUTPUT_DIR}: ${(err as Error).message}`);
}
