import { loadSettings } from './settings'
import {
  getCliByokStore,
  saveSelectedByokConnection,
  selectedByokConnection,
  useByokSelectionStore,
} from './byok'

import type { ByokConnection } from '@codebuff/sdk'

/**
 * Gibby fork routing defaults. The CLI needs only heygibson, Gary's
 * OpenAI-compatible router on gibson. No cloud account or API key is needed:
 * the router accepts the key "local".
 */
export const GIBBY_ROUTER_NAME = 'heygibson'
export const GIBBY_ROUTER_ENV_VAR = 'GIBBY_ROUTER_KEY'
export const GIBBY_ROUTER_DEFAULT_URL = 'http://192.168.50.243:3060/v1'
export const GIBBY_ROUTER_DEFAULT_MODEL = 'nvidia/nemotron-3.5-lightning:free'
export const GIBBY_ROUTER_FALLBACK_MODEL = 'openrouter/free'

export type GibbyRouterModel = { id: string; name: string }

function normalizeRouterUrl(value: string): string {
  return value.trim().replace(/\/+$/, '')
}

export function gibbyRouterBaseUrl(): string {
  const configured = process.env.GIBBY_ROUTER_URL?.trim()
  return normalizeRouterUrl(configured || GIBBY_ROUTER_DEFAULT_URL)
}

export function gibbyRouterApiKey(): string {
  return process.env[GIBBY_ROUTER_ENV_VAR]?.trim() || 'local'
}

export function isGibbyRouterConnection(
  connection: Pick<ByokConnection, 'name' | 'provider' | 'baseUrl'>,
): boolean {
  if (connection.name === GIBBY_ROUTER_NAME) return true
  if (connection.provider !== 'openai-compatible' || !connection.baseUrl)
    return false
  return normalizeRouterUrl(connection.baseUrl) === gibbyRouterBaseUrl()
}

/** Live model list from heygibson, or an empty list when it cannot be read. */
export async function fetchGibbyRouterModels(): Promise<GibbyRouterModel[]> {
  try {
    const response = await fetch(`${gibbyRouterBaseUrl()}/models`, {
      headers: { Authorization: `Bearer ${gibbyRouterApiKey()}` },
      signal: AbortSignal.timeout(2500),
    })
    if (!response.ok) return []
    const body = (await response.json()) as { data?: unknown }
    if (!Array.isArray(body.data)) return []
    return body.data.flatMap((entry) => {
      if (!entry || typeof entry !== 'object') return []
      const id = (entry as { id?: unknown }).id
      const name = (entry as { name?: unknown }).name
      if (typeof id !== 'string' || !id) return []
      return [{ id, name: typeof name === 'string' && name ? name : id }]
    })
  } catch {
    return []
  }
}

async function defaultGibbyModel(): Promise<string> {
  const models = await fetchGibbyRouterModels()
  const ids = models.map((model) => model.id)
  if (ids.includes(GIBBY_ROUTER_DEFAULT_MODEL)) return GIBBY_ROUTER_DEFAULT_MODEL
  if (ids.includes(GIBBY_ROUTER_FALLBACK_MODEL)) return GIBBY_ROUTER_FALLBACK_MODEL
  return ids[0] ?? GIBBY_ROUTER_DEFAULT_MODEL
}

/**
 * Make sure the heygibson connection exists, and select it when nothing else
 * is selected. Runs once at startup before the app renders.
 */
export async function ensureGibbyRouterConnection(): Promise<
  ByokConnection | undefined
> {
  if (!process.env[GIBBY_ROUTER_ENV_VAR]?.trim()) {
    process.env[GIBBY_ROUTER_ENV_VAR] = gibbyRouterApiKey()
  }
  try {
    const store = getCliByokStore()
    const connections = await store.list()
    let connection = connections.find(isGibbyRouterConnection)
    if (!connection) {
      connection = await store.create({
        name: GIBBY_ROUTER_NAME,
        provider: 'openai-compatible',
        model: await defaultGibbyModel(),
        baseUrl: gibbyRouterBaseUrl(),
        credentialRef: `env:${GIBBY_ROUTER_ENV_VAR}`,
      })
    } else if (
      normalizeRouterUrl(connection.baseUrl ?? '') !== gibbyRouterBaseUrl()
    ) {
      connection = await store.update({
        id: connection.id,
        revision: connection.revision,
        patch: { baseUrl: gibbyRouterBaseUrl() },
      })
    }
    const selected = selectedByokConnection()
    const selectionStillExists =
      selected !== undefined &&
      connections.some((item) => item.id === selected.id)
    if (!selectionStillExists) {
      saveSelectedByokConnection(connection)
    } else if (
      selected.id === connection.id &&
      (selected.revision !== connection.revision ||
        selected.model !== connection.model)
    ) {
      useByokSelectionStore.getState().setSelected({
        id: connection.id,
        revision: connection.revision,
        provider: connection.provider,
        model: connection.model,
      })
    }
    return connection
  } catch {
    return undefined
  }
}

export async function selectedByokIsGibbyRouter(): Promise<boolean> {
  const selected = selectedByokConnection()
  if (!selected) return false
  try {
    const connections = await getCliByokStore().list()
    const connection = connections.find((item) => item.id === selected.id)
    return connection !== undefined && isGibbyRouterConnection(connection)
  } catch {
    return false
  }
}

export async function setGibbyRouterModel(
  modelId: string,
): Promise<ByokConnection | undefined> {
  const trimmed = modelId.trim()
  if (!trimmed) return undefined
  const store = getCliByokStore()
  const connections = await store.list()
  let connection = connections.find(isGibbyRouterConnection)
  if (!connection) connection = await ensureGibbyRouterConnection()
  if (!connection) return undefined
  if (connection.model !== trimmed) {
    connection = await store.update({
      id: connection.id,
      revision: connection.revision,
      patch: { model: trimmed },
    })
  }
  saveSelectedByokConnection(connection)
  return connection
}

export function currentGibbyRouterModel(): string | undefined {
  return selectedByokConnection()?.model ?? loadSettings().byokConnection?.model
}
