import { chmodSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { TextDecoder } from "node:util";

try {
  const sourceBytes = readFileSync(new URL("./emoji.txt", import.meta.url));
  const source = new TextDecoder("utf-8", {
    fatal: true,
    ignoreBOM: true,
  }).decode(sourceBytes);

  if (!source.endsWith("\n")) {
    throw new Error("emoji.txt must end with exactly one LF.");
  }

  const emoji = source.slice(0, -1);
  const graphemes = [...new Intl.Segmenter("en", {
    granularity: "grapheme",
  }).segment(emoji)];

  if (
    graphemes.length !== 1 ||
    [...emoji].length !== 1 ||
    !/^\p{Emoji_Presentation}$/u.test(emoji) ||
    !/^\p{Extended_Pictographic}$/u.test(emoji) ||
    /\p{Emoji_Component}/u.test(emoji)
  ) {
    throw new Error(
      "emoji.txt must contain one standalone default-presentation emoji, no other characters, and exactly one final LF.",
    );
  }

  const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR;

  if (outputDirectory !== undefined) {
    if (outputDirectory.length === 0 || !statSync(outputDirectory).isDirectory()) {
      throw new Error("MAKEFUN_OUTPUT_DIR must name an existing directory.");
    }

    const outputFile = join(outputDirectory, "entry.txt");
    writeFileSync(outputFile, sourceBytes, {
      mode: 0o644,
    });
    // Creation mode is masked by umask; existing files retain their old mode.
    chmodSync(outputFile, 0o644);
  }

  process.stdout.write(sourceBytes);
} catch (failure) {
  const detail = failure instanceof Error ? failure.message : String(failure);
  process.stderr.write(`Cannot produce the emoji: ${detail}\n`);
  process.exitCode = 1;
}
