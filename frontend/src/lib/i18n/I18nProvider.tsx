"use client"

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react"
import { apiClient } from "@/lib/api-client"
import { DICTIONNAIRES, DictionnaireI18n, Langue } from "./dictionaries"

const STORAGE_KEY = "app_langue"

function estLangueValide(valeur: unknown): valeur is Langue {
  return valeur === "fr" || valeur === "mg" || valeur === "en"
}

interface I18nContextValue {
  langue: Langue
  setLangue: (nouvelle: Langue, options?: { synchroniserBackend?: boolean }) => void
  t: DictionnaireI18n
}

const I18nContext = createContext<I18nContextValue>({
  langue: "fr",
  setLangue: () => {},
  t: DICTIONNAIRES.fr,
})

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [langue, setLangueState] = useState<Langue>("fr")

  useEffect(() => {
    if (typeof window === "undefined") return
    const sauvegardee = window.localStorage.getItem(STORAGE_KEY)
    if (estLangueValide(sauvegardee)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLangueState(sauvegardee)
      document.documentElement.lang = sauvegardee
    }
  }, [])

  const setLangue = useCallback(
    (nouvelle: Langue, options?: { synchroniserBackend?: boolean }) => {
      setLangueState(nouvelle)
      if (typeof window !== "undefined") {
        window.localStorage.setItem(STORAGE_KEY, nouvelle)
        document.documentElement.lang = nouvelle

        const doitSync = options?.synchroniserBackend !== false
        const token = window.localStorage.getItem("access_token")
        if (doitSync && token) {
          apiClient.patch("/accounts/me/", { langue: nouvelle }).catch(() => {
            // Ignorer silencieusement si la session vient d'expirer
          })
        }
      }
    },
    []
  )

  const value = useMemo<I18nContextValue>(
    () => ({
      langue,
      setLangue,
      t: DICTIONNAIRES[langue],
    }),
    [langue, setLangue]
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  return useContext(I18nContext)
}
