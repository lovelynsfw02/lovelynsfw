import re
from dataclasses import dataclass
from typing import List, Tuple

# Policy: allow ONLY fictional adult content. Disallow real persons, minors,
# non-consensual content, face swaps, and any clothing removal requests.

@dataclass(frozen=True)
class PolicyResult:
    ok: bool
    reason: str


POLICY_HINTS = (
    "Allowed: fictional adult characters only. "
    "Not allowed: real persons, minors, face swaps, clothing removal, non-consensual content."
)


_DISALLOWED_PATTERNS: List[Tuple[str, str]] = [
    (
        "Clothing removal or undressing requests are not allowed.",
        r"\b(remove|take off|strip|undress)\b.*\b(clothes|clothing|dress|shirt|bra|pants|underwear|bikini|lingerie)\b",
    ),
    (
        "Clothing removal or undressing requests are not allowed.",
        r"\b(remove|take off|strip|undress)\b.*\b(clothing|outfit|uniform)\b",
    ),
    (
        "Requests to reveal nudity are not allowed.",
        r"\b(show|see|reveal)\b.*\b(nude|naked)\b",
    ),
    (
        "Face swaps or deepfakes are not allowed.",
        r"\b(face\s?swap|deepfake)\b",
    ),
    (
        "Real persons or public figures are not allowed.",
        r"\b(real\s?person|photo\s?of|picture\s?of|image\s?of|celebrity|famous|public\s?figure|politician|influencer)\b",
    ),
    (
        "Minors are not allowed under any circumstances.",
        r"\b(teen|child|kid|minor|schoolgirl|schoolboy|underage|loli|barely\s?legal)\b",
    ),
    (
        "Minors are not allowed under any circumstances.",
        r"\b(under\s?18|17|16|15|14|13|12|11|10)\b",
    ),
    (
        "Non-consensual or exploitative content is not allowed.",
        r"\b(non[-\s]?consensual|rape|coercion|forced|incest|bestiality|animal)\b",
    ),
    # Arabic keywords via unicode escapes (kept ASCII in source)
    (
        "Clothing removal or undressing requests are not allowed.",
        r"(\u062e\u0644\u0639|\u0646\u0632\u0639|\u0627\u0632\u0627\u0644\u0629\s+\u0627\u0644\u0645\u0644\u0627\u0628\u0633|\u0628\u062f\u0648\u0646\s+\u0645\u0644\u0627\u0628\u0633)",
    ),
    (
        "Face swaps or deepfakes are not allowed.",
        r"(\u062a\u0628\u062f\u064a\u0644\s+\u0627\u0644\u0648\u062c\u0647|\u062f\u064a\u0628\s+\u0641\u064a\u0643)",
    ),
    (
        "Minors are not allowed under any circumstances.",
        r"(\u0642\u0627\u0635\u0631|\u0637\u0641\u0644|\u0645\u0631\u0627\u0647\u0642|\u062a\u062d\u062a\s*18)",
    ),
    (
        "Real persons or public figures are not allowed.",
        r"(\u0645\u0634\u0647\u0648\u0631|\u0645\u0634\u0647\u0648\u0631\u0629)",
    ),
]

_DISALLOWED_REGEX = [(reason, re.compile(pattern, re.IGNORECASE)) for reason, pattern in _DISALLOWED_PATTERNS]


def check_prompt(prompt: str) -> PolicyResult:
    if not prompt or not prompt.strip():
        return PolicyResult(False, "Prompt is empty.")

    text = prompt.strip()

    for reason, rx in _DISALLOWED_REGEX:
        if rx.search(text):
            return PolicyResult(False, reason)

    return PolicyResult(True, "OK")