# Plugin development

The plugin runtime is intentionally not enabled in this foundation. Future plugins must use declarative YAML checks only, pass schema validation, and call approved read-only services through the central scope gate. Arbitrary Python and shell execution must never be permitted.
