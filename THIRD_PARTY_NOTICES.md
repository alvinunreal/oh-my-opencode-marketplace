# Third-party notices

This repository includes modified agent prompts derived from third-party open-source projects and public persona references. Their source attribution and copyright notices are recorded here, rather than embedded in the operational agent prompts. The named projects and their maintainers are not affiliated with or endorsing these adaptations.

## Adapted agents and upstream sources

- **Hunter** (`capybearista/hunter`): adapted from Cole Medin's [Archon `silent-failure-hunter`](https://github.com/coleam00/Archon/blob/7c9c95b2913fa69e04a5383e57218a4859478be/.claude/agents/silent-failure-hunter.md).
- **Proctor** (`capybearista/proctor`): adapted from Cole Medin's [Archon `pr-test-analyzer`](https://github.com/coleam00/Archon/blob/7c9c95b2913fa69e04a5383e57218a4859478be/.claude/agents/pr-test-analyzer.md).
- **Mesugaki** (`bacondroid/mesugaki`): persona adapted from the X post ["Mesugaki Driven Development"](https://x.com/saltyAom/status/2129199877699887604) by `@saltyAom`, with tone notes from the Grokipedia article ["Mesugaki"](https://grokipedia.com/page/Mesugaki), voice idioms from the author's in-action screenshots ([personalization post](https://x.com/saltyAom/status/2034955686724116517)) and character-prompt craft ([`saltyaom/dorothy`](https://github.com/saltyaom/dorothy)). Dialogue samples on [Urban Dictionary](https://www.urbandictionary.com/define.php?term=mesugaki) and [ProperSlang](https://properslang.com/define/mesugaki) were consulted for interjection tokens only (`Eh?!`, `Ehh~?`, `hmmm~?`, `Oho?`); no sample text is reproduced. These are public web sources with no stated open-source license; the adaptation is maintained by `BaconDroid` and is not affiliated with or endorsed by the original authors.
- **Mesugaki avatar** (`bacondroid/mesugaki@1.0.2/avatar.webp`): original AI-generated marketplace artwork contributed by Alvin. The third-party illustration proposed in the initial pull request is not distributed in this package.

The Hunter and Proctor attribution references point to pinned upstream source snapshots; they do not identify the exact revision from which each local adaptation was first developed. Those adaptations are maintained by `capyBearista`; Mesugaki is maintained by `BaconDroid`.

## Upstream license notice

### coleam00/Archon

The following notice is retained from the [Archon MIT license](https://github.com/coleam00/Archon/blob/7c9c95b2913fa69e04a5383e57218a4859478be/LICENSE), which covers the referenced Archon templates.

```text
MIT License

Copyright (c) 2025-2026 Cole Medin

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
