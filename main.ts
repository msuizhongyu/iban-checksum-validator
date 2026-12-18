// Fastest Bulk IBAN Checksum Validator in Node.
// Reads the one file in /input, one candidate IBAN per line, and writes
// /output/<id>.out with one answer per input line: "CC VALID" or
// "CC INVALID" (XX when the line does not start with two ASCII letters).
// Per line: strip spaces, upper-case; valid means 15-34 chars matching
// /^[A-Z]{2}\d{2}[A-Z0-9]+$/ and the rearranged number (first 4 chars moved
// to the end, letters A-Z as 10-35) is 1 mod 97. No country list is checked.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const file = readdirSync('/input')[0];
const text = readFileSync('/input/' + file, 'utf8');
const lines = text === '' ? [] : (text.endsWith('\n') ? text.slice(0, -1) : text).split('\n');

function isValidIban(s: string): boolean {
  if (s.length < 15 || s.length > 34) return false;
  if (!/^[A-Z]{2}\d{2}[A-Z0-9]+$/.test(s)) return false;
  const rearranged = s.slice(4) + s.slice(0, 4);
  let remainder = 0;
  for (let i = 0; i < rearranged.length; i++) {
    const code = rearranged.charCodeAt(i);
    if (code >= 65 && code <= 90) {
      const value = code - 55; // A=10 .. Z=35, two digits
      remainder = (remainder * 10 + Math.floor(value / 10)) % 97;
      remainder = (remainder * 10 + (value % 10)) % 97;
    } else {
      remainder = (remainder * 10 + (code - 48)) % 97;
    }
  }
  return remainder === 1;
}

const answers: string[] = [];
for (const raw of lines) {
  const s = raw.replace(/ /g, '').toUpperCase();
  const a = s.charCodeAt(0);
  const b = s.charCodeAt(1);
  const startsWithLetters = a >= 65 && a <= 90 && b >= 65 && b <= 90;
  if (!startsWithLetters) {
    answers.push('XX INVALID');
  } else {
    answers.push(s.slice(0, 2) + (isValidIban(s) ? ' VALID' : ' INVALID'));
  }
}

mkdirSync('/output', { recursive: true });
writeFileSync('/output/' + file.replace(/\.in$/, '.out'), answers.length ? answers.join('\n') + '\n' : '');
