'use strict';

const { execFileSync } = require('child_process');
const path = require('path');

const root = path.resolve(__dirname, '..');
const listed = execFileSync('git', ['ls-files', 'node_modules'], {
  cwd: root,
  encoding: 'utf8',
  maxBuffer: 64 * 1024 * 1024,
});
const count = listed.split('\n').filter(Boolean).length;

if (count > 0) {
  console.error(
    `node_modules is tracked (${count} files). Remove them from the index in a follow-up, or rewrite history. Do not add files under node_modules. This check does not delete them.`,
  );
  process.exit(1);
}
