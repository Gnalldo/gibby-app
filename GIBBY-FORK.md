# Gibby Fork of Freebuff

This is a Gibby fork of CodebuffAI/Freebuff.

- License: Apache-2.0 (see LICENSE)
- Upstream credits kept in NOTICE
- Product name changed from Freebuff to Gibby in the CLI, README and WINDOWS.md
- CLI binary name: `gibby` (`bun freebuff/cli/build.ts <version>`)
- Icons: valid 64x64 `assets/gibby.png` and `assets/gibby.ico`
- Router: to send model calls to the Gibson router, add a BYOK connection:

  ```
  /byok add gibby openai-compatible auto GIBBY_ROUTER_KEY http://192.168.50.242:3060/v1
  ```

  Set `GIBBY_ROUTER_KEY` to a router API key (or leave empty if the router does not require one).
  The router's OpenAI-compatible endpoint is `http://192.168.50.242:3060/v1/chat/completions`;
  model alias `auto` lets the router pick.
- The Codebuff cloud endpoints for login/sessions/agent runs are unchanged; only model calls
  are routed through BYOK.
