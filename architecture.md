# Architecture

The Flask dashboard and CLI call the shared scanner engine. The scanner validates the supplied public URL, performs low-impact observations and returns a normalized report. SQLite stores completed reports. The UI reads history through JSON endpoints. The dashboard binds to 127.0.0.1 by default.

The larger modular service architecture (event bus, async queue, scheduler, plugins and API assessment) is not part of this runnable foundation yet.
