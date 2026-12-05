// SPDX-License-Identifier: MIT
import { PALETTE_AREA, TITLEBAR_AREAS } from '@hermes/plugin-sdk'
import { useEffect } from 'react'
import { jsx } from 'react/jsx-runtime'

const ID = 'bot-quick-switch'
const ENABLED_KEY = 'enabled'
const ROSTER_ROW = 'button[data-roster-key]'
const BOTS_TAB = "[data-tree-tab='hermes-bots:pane'], [data-pane-tab-id='hermes-bots:pane']"
const BLOCKING_OVERLAY =
  "[data-slot='dialog-content'], [data-slot='alert-dialog-content'], [data-slot='sheet-content'], [role='dialog'], [cmdk-root]"
const IS_MAC = typeof navigator !== 'undefined' && /mac/i.test(navigator.platform || navigator.userAgent || '')

let storage = null

const readEnabled = () => {
  try { return storage?.get?.(ENABLED_KEY, 'on') !== 'off' } catch { return true }
}

const setEnabled = next => {
  try { storage?.set?.(ENABLED_KEY, next ? 'on' : 'off') } catch {}
}

function getUniqueRosterRows() {
  const seen = new Set()
  const rows = []
  for (const el of document.querySelectorAll(ROSTER_ROW)) {
    const key = el.getAttribute('data-roster-key') || ''
    if (!key || seen.has(key)) continue
    seen.add(key)
    rows.push(el)
  }
  return rows
}

function activateBotSlot(slot) {
  const rows = getUniqueRosterRows()
  if (rows.length) {
    rows[slot - 1]?.click()
    return true
  }

  const tab = document.querySelector(BOTS_TAB)
  if (!tab) return false
  tab.click()

  const deadline = performance.now() + 700
  const waitAndClick = () => {
    const mounted = getUniqueRosterRows()
    if (mounted.length) {
      mounted[slot - 1]?.click()
      return
    }
    if (performance.now() < deadline) window.requestAnimationFrame(waitAndClick)
  }
  window.requestAnimationFrame(waitAndClick)
  return true
}

function matchesSwitchModifier(e) {
  if (e.altKey || e.shiftKey || e.repeat || e.isComposing) return false
  return IS_MAC ? e.metaKey && !e.ctrlKey : e.ctrlKey && !e.metaKey
}

function BotQuickSwitchRuntime() {
  useEffect(() => {
    const onKeyDown = e => {
      if (!readEnabled() || !matchesSwitchModifier(e)) return
      if (document.documentElement.hasAttribute('data-hud-window')) return
      const m = /^(?:Digit|Numpad)([1-9])$/.exec(e.code || '')
      if (!m) return
      if (document.querySelector(BLOCKING_OVERLAY)) return
      if (activateBotSlot(Number(m[1]))) {
        e.preventDefault()
        e.stopImmediatePropagation()
      }
    }

    window.addEventListener('keydown', onKeyDown, { capture: true })
    return () => window.removeEventListener('keydown', onKeyDown, { capture: true })
  }, [])

  return null
}

export default {
  id: ID,
  name: 'Bot Quick Switch',
  register(ctx) {
    storage = ctx.storage
    ctx.register({
      id: 'toggle-shortcut',
      area: PALETTE_AREA,
      data: {
        id: `${ID}.toggle`,
        label: `Bot Quick Switch: ${IS_MAC ? '⌘' : 'Ctrl+'}1–9 switch bot`,
        detail: () => (readEnabled() ? 'On' : 'Off'),
        detailVariant: 'state',
        keepOpen: true,
        keywords: ['bot', 'switch', 'shortcut', 'cmd', 'number', 'quick', 'roster'],
        run: () => setEnabled(!readEnabled())
      }
    })
    ctx.register({
      id: 'runtime',
      area: TITLEBAR_AREAS.center,
      order: 9998,
      render: () => jsx(BotQuickSwitchRuntime, {})
    })
  }
}
