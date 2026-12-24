# Gibby Fork of Freebuff

This is a Gibby fork of CodebuffAI/Freebuff. The upstream license (Apache-2.0,
see `LICENSE`) and credits (`NOTICE`) stay in place. Maintained by Gnalldo
(Gary's developer handle).

## Changes

- Product name changed from Freebuff to Gibby in the CLI, README and WINDOWS.md.
- CLI binary name: `gibby` (`bun freebuff/cli/build.ts <version>`).
- Icons: valid 64x64 `assets/gibby.png` and `assets/gibby.ico`.
- Display and assistant name: Gibby.

## Router: heygibson is wired in by default

No Codebuff/Freebuff cloud login and no other provider are needed.

- On startup the CLI creates a BYOK connection named `heygibson` when it is
  missing, and selects it when nothing else is selected.
- Endpoint: `http://192.168.50.243:3060/v1` (OpenAI-compatible). Override it with
  `GIBBY_ROUTER_URL`.
- Key: `local`, sent through `GIBBY_ROUTER_KEY` (set to `local` when unset).
- Models come from the router's `/v1/models` list. The default model is
  `nvidia/nemotron-3.5-lightning:free`.
- `/model` opens the Gibby model picker with every model heygibson answers.
  `/model <id>` switches directly and saves the pick.
- `normalizeByokBaseUrl` allows plain HTTP on loopback and private LAN
  addresses (`10/8`, `172.16/12`, `192.168/16`, `169.254/16`). Public hosts
  still require HTTPS.
- BYOK requests go directly to the router's `/chat/completions`. Freebuff's
  cloud endpoints for login/sessions/agent runs remain in the code for
  upstream compatibility, but are not used for chat when the heygibson
  connection is selected.

## Build

`bun run build:sdk` and `bun run build:freebuff` build from a clean checkout.

TypeScript is pinned to `5.7.3` in the root and SDK `package.json` and in
`overrides`. The old `5.5.4` pin could not parse the generic `Buffer` and
`Uint8Array` types from `@types/node` 22, and `dts-bundle-generator` pulled its
own nested TypeScript `7.0.2`, which has no `ts.sys`; both broke the
declaration bundle.
