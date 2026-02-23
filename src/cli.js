#!/usr/bin/env node

import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { marked } from 'marked';

function printUsage() {
  console.error('Usage: mdhtml <input.md> [output.html]');
}

async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    printUsage();
    process.exit(1);
  }

  const inputPath = resolve(args[0]);
  const outputPath = args[1] ? resolve(args[1]) : null;

  let markdown;
  try {
    markdown = await readFile(inputPath, 'utf-8');
  } catch (err) {
    if (err.code === 'ENOENT') {
      console.error(`Error: File not found: ${inputPath}`);
    } else if (err.code === 'EACCES') {
      console.error(`Error: Permission denied: ${inputPath}`);
    } else {
      console.error(`Error reading file: ${err.message}`);
    }
    process.exit(1);
  }

  let html;
  try {
    html = await marked(markdown);
  } catch (err) {
    console.error(`Error converting markdown: ${err.message}`);
    process.exit(1);
  }

  if (outputPath) {
    try {
      await writeFile(outputPath, html, 'utf-8');
      console.log(`Converted ${args[0]} → ${args[1]}`);
    } catch (err) {
      console.error(`Error writing file: ${err.message}`);
      process.exit(1);
    }
  } else {
    process.stdout.write(html);
  }
}

main();
