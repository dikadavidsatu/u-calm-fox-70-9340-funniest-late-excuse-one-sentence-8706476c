#!/usr/bin/env python3
"""Funniest Late Excuse — One Sentence — entry program.

Writes a single one-sentence excuse for arriving late to a meeting to
/output/entry.txt (the harness path the make.fun grader reads).
"""

import os

ENTRY_LINE = (
    "Sorry I'm late — I held the church door for one lady and somehow "
    "ended up walking the bride down the aisle, because her dad took "
    "one look at my suit and decided I was family."
)

OUTPUT_PATH = os.environ.get("ENTRY_OUTPUT", "/output/entry.txt")

MIN_CHARS = 1
MAX_CHARS = 199


def validate_line(line: str) -> str:
    """Return the entry line if it passes the competition gate."""
    assert MIN_CHARS <= len(line) <= MAX_CHARS, "entry must be 1-199 characters"
    assert line and not line.isspace(), "entry must not be only whitespace"
    assert "\n" not in line, "entry must be a single line"
    assert line.count(".") == 1 and line.endswith("."), "entry must be one sentence"
    return line


def main() -> None:
    line = validate_line(ENTRY_LINE.strip())
    os.makedirs(os.path.dirname(OUTPUT_PATH), exist_ok=True)
    with open(OUTPUT_PATH, "w", encoding="utf-8") as f:
        f.write(line)


if __name__ == "__main__":
    main()
