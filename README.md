# cancelx

Chrome extension that redirects `https://x.com/*` to a configurable host (default `xnotme.com`). Path and query are preserved.

## **CAVEAT**

This was written using LLMs. I (a human) have reviewed the code for
non-maliciousness, and it works well.

## Install

1. `chrome://extensions` → enable Developer mode.
2. Load unpacked → select this directory.

## Configure

Extension details → Extension options → enter a host → Save.

Applies to top-level and iframe navigations (`main_frame`, `sub_frame`) via a `declarativeNetRequest` dynamic rule.

## License

This is released into the public domain under the [Unlicense](https://unlicense.org/).

