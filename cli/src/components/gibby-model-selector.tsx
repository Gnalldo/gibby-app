import { TextAttributes } from '@opentui/core'
import { useKeyboard } from '@opentui/react'
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'

import { SelectableList } from './selectable-list'
import { useTheme } from '../hooks/use-theme'
import { isPlainEnterKey } from '../utils/terminal-enter-detection'
import {
  fetchGibbyRouterModels,
  gibbyRouterBaseUrl,
  type GibbyRouterModel,
} from '../utils/gibby-router'

import type { SelectableListHandle } from './selectable-list'

interface GibbyModelSelectorProps {
  maxHeight: number
  currentModel?: string
  onSelect: (model: string) => void
  onCancel: () => void
}

/**
 * Lists the models heygibson answers on /v1/models. Used by /model while the
 * heygibson connection is selected, so Gary picks his router models directly.
 */
export const GibbyModelSelector: React.FC<GibbyModelSelectorProps> = ({
  maxHeight,
  currentModel,
  onSelect,
  onCancel,
}) => {
  const theme = useTheme()
  const [models, setModels] = useState<GibbyRouterModel[]>([])
  const [loading, setLoading] = useState(true)
  const [focusedIndex, setFocusedIndex] = useState(0)
  const listRef = useRef<SelectableListHandle | null>(null)

  useEffect(() => {
    let cancelled = false
    void fetchGibbyRouterModels().then((list) => {
      if (cancelled) return
      setModels(list)
      setLoading(false)
      const currentIndex = list.findIndex((model) => model.id === currentModel)
      if (currentIndex >= 0) setFocusedIndex(currentIndex)
    })
    return () => {
      cancelled = true
    }
  }, [currentModel])

  const items = useMemo(
    () =>
      models.map((model) => ({
        id: model.id,
        label: model.name,
        icon: model.id === currentModel ? '●' : '○',
        secondary: model.id === model.name ? undefined : model.id,
      })),
    [models, currentModel],
  )

  const choose = useCallback(
    (index: number) => {
      const model = models[index]
      if (model) onSelect(model.id)
    },
    [models, onSelect],
  )

  useKeyboard(
    useCallback(
      (key) => {
        if (key.name === 'escape' || (key.ctrl && key.name === 'c')) {
          key.preventDefault?.()
          key.stopPropagation?.()
          onCancel()
          return
        }
        if (models.length === 0) return
        if (key.name === 'up' || key.name === 'k') {
          key.preventDefault?.()
          key.stopPropagation?.()
          setFocusedIndex(
            (index) => (index - 1 + models.length) % models.length,
          )
          return
        }
        if (key.name === 'down' || key.name === 'j') {
          key.preventDefault?.()
          key.stopPropagation?.()
          setFocusedIndex((index) => (index + 1) % models.length)
          return
        }
        if (isPlainEnterKey(key)) {
          key.preventDefault?.()
          key.stopPropagation?.()
          choose(focusedIndex)
        }
      },
      [models.length, focusedIndex, choose, onCancel],
    ),
  )

  const baseUrl = gibbyRouterBaseUrl()
  return (
    <box style={{ flexDirection: 'column', paddingLeft: 1, paddingRight: 1 }}>
      <text
        style={{ fg: theme.foreground, attributes: TextAttributes.BOLD }}
      >
        Gibby models from heygibson
      </text>
      <text style={{ fg: theme.muted }}>
        {loading
          ? `Loading models from ${baseUrl} ...`
          : `↑↓ choose model · Enter select · Esc cancel · ${baseUrl}`}
      </text>
      {!loading && items.length === 0 ? (
        <text style={{ fg: theme.warning }}>
          {`No models answered at ${baseUrl}/models. Check that heygibson is running, then try /model again.`}
        </text>
      ) : (
        <SelectableList
          ref={listRef}
          items={items}
          focusedIndex={focusedIndex}
          maxHeight={Math.max(3, maxHeight - 3)}
          onSelect={(_item, index) => choose(index)}
          onFocusChange={setFocusedIndex}
          emptyMessage="Loading models..."
        />
      )}
    </box>
  )
}
