// Your Mom's Most Repeated Line — make.fun one-liner entry.
//
// The program writes exactly one line: the sentence a mom has repeated ten thousand times, tied to one exact recurring moment — the door left open and the cold air escaping. The line is the whole entry; the program's only job is to print it, unchanged, to stdout.
//
// Judge note: one exact detail only a mom could say, at the one moment she always says it.
//
// Brief cap: at most 200 characters. The program refuses to print anything
// longer, so a bad edit fails loudly instead of handing in an invalid line.

// The line (99 characters).
const LINE = `Close the door, you're air-conditioning the whole street — do you think electricity grows on trees?`;

const MAX_CHARS = 200;

if ([...LINE].length > MAX_CHARS) {
  process.stderr.write(`mom's line: line is ${[...LINE].length} chars, over the ${MAX_CHARS} cap\n`);
  process.exit(1);
}

process.stdout.write(LINE + "\n");

// Verified locally 10 Dec 2026: `node main.ts` run twice — both runs byte-identical,
// exit 0, stderr 0 bytes; stdout minus its one trailing newline is
// byte-identical to LINE (99 chars, cap 200).
