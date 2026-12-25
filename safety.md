# Safety model

- Require an explicit authorization confirmation in both UI and CLI.
- Reject non-public IP destinations during DNS validation.
- Do not follow redirects.
- Never submit HTML forms.
- Safe Active profile is limited to a harmless OPTIONS request.
- Do not collect credentials, tokens or session cookies.
- Do not run exploit payloads, brute force, fuzzing or state-changing checks.

DNS resolution and the later HTTP connection are not pinned to the same resolved address in this foundation, so DNS rebinding is a known limitation.
