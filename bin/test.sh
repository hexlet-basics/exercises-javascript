#!/bin/bash

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

# --root is required: since version 5 vitest looks for its config only in the root
# directory, and the default `include` does not match test.js. `run` fails when no
# test file is found, while `related` exits with 0 and accepts any solution.
FORCE_COLOR=1 vitest run --root "$root" "$(pwd)/test.js"
