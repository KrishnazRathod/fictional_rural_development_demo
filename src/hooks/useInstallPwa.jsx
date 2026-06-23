import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

const DISMISS_KEY = 'suryapura-pwa-dismissed'

const InstallPwaContext = createContext(null)

function isStandaloneMode() {
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true
  )
}

function isIosDevice() {
  return /iphone|ipad|ipod/i.test(navigator.userAgent)
}

export function InstallPwaProvider({ children }) {
  const [deferredPrompt, setDeferredPrompt] = useState(null)
  const [isStandalone, setIsStandalone] = useState(false)
  const [isIos, setIsIos] = useState(false)
  const [isDismissed, setIsDismissed] = useState(false)
  const [installed, setInstalled] = useState(false)

  useEffect(() => {
    setIsStandalone(isStandaloneMode())
    setIsIos(isIosDevice())
    setIsDismissed(localStorage.getItem(DISMISS_KEY) === '1')

    const onBeforeInstall = (event) => {
      event.preventDefault()
      setDeferredPrompt(event)
    }

    const onInstalled = () => {
      setInstalled(true)
      setDeferredPrompt(null)
      setIsStandalone(true)
    }

    window.addEventListener('beforeinstallprompt', onBeforeInstall)
    window.addEventListener('appinstalled', onInstalled)

    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall)
      window.removeEventListener('appinstalled', onInstalled)
    }
  }, [])

  const canInstall = !isStandalone && !installed && (Boolean(deferredPrompt) || isIos)
  const showPrompt = canInstall && !isDismissed

  const install = useCallback(async () => {
    if (!deferredPrompt) return false

    deferredPrompt.prompt()
    const { outcome } = await deferredPrompt.userChoice

    if (outcome === 'accepted') {
      setDeferredPrompt(null)
      setIsDismissed(true)
      localStorage.setItem(DISMISS_KEY, '1')
      return true
    }

    return false
  }, [deferredPrompt])

  const dismiss = useCallback(() => {
    localStorage.setItem(DISMISS_KEY, '1')
    setIsDismissed(true)
  }, [])

  const value = useMemo(
    () => ({
      canInstall,
      showPrompt,
      isIos,
      isStandalone,
      install,
      dismiss,
      hasNativePrompt: Boolean(deferredPrompt),
    }),
    [canInstall, showPrompt, isIos, isStandalone, install, dismiss, deferredPrompt]
  )

  return (
    <InstallPwaContext.Provider value={value}>{children}</InstallPwaContext.Provider>
  )
}

export function useInstallPwa() {
  const context = useContext(InstallPwaContext)
  if (!context) {
    throw new Error('useInstallPwa must be used within InstallPwaProvider')
  }
  return context
}
