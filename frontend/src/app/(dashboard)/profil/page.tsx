"use client"

import { useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { apiClient } from "@/lib/api-client"
import { CurrentUser } from "@/components/sidebar"
import { Loader2, Globe, CheckCircle2 } from "lucide-react"
import { ProfilePhotoCard } from "@/components/profil/ProfilePhotoCard"
import { InformationsPersonnellesCard } from "@/components/profil/InformationsPersonnellesCard"
import { MotDePasseCard } from "@/components/profil/MotDePasseCard"
import { LanguageSwitcher } from "@/components/LanguageSwitcher"
import { useI18n } from "@/lib/i18n/I18nProvider"

export default function ProfilPage() {
  const { t } = useI18n()
  const [langueSaved, setLangueSaved] = useState(false)
  const {
    data: user,
    isLoading: isUserLoading,
    isError: isUserError,
  } = useQuery<CurrentUser>({
    queryKey: ["me"],
    queryFn: async () => {
      const { data } = await apiClient.get<CurrentUser>("/accounts/me/")
      return data
    },
    retry: false,
  })

  if (isUserLoading) {
    return (
      <div className="flex flex-1 items-center justify-center p-12">
        <div className="flex flex-col items-center gap-3 text-slate-500">
          <Loader2 className="size-8 animate-spin text-primary" />
          <p className="text-sm">{t.profil.chargement}</p>
        </div>
      </div>
    )
  }

  if (isUserError || !user) {
    return (
      <div className="flex flex-1 items-center justify-center p-12">
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center max-w-md">
          <p className="text-sm font-medium text-red-800">
            {t.profil.erreurChargement}
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-full bg-slate-50/50 dark:bg-background py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1020px] mx-auto w-full space-y-6">
        {/* 1. En-tête de page */}
        <div>
          <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-100 tracking-tight">
            {t.profil.titre}
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            {t.profil.sousTitre}
          </p>
        </div>

        {/* Préférence de langue (Module 16) */}
        <div className="rounded-xl border border-border/80 bg-card p-5 shadow-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Globe className="size-5" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-foreground">{t.profil.carteLangueTitre}</h2>
              <p className="text-xs text-muted-foreground mt-0.5">{t.profil.carteLangueDesc}</p>
              {langueSaved && (
                <p className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="size-3.5" />
                  {t.profil.langueEnregistree}
                </p>
              )}
            </div>
          </div>
          <LanguageSwitcher
            onChanged={() => {
              setLangueSaved(true)
              setTimeout(() => setLangueSaved(false), 3000)
            }}
          />
        </div>

        {/* 2. Carte Photo (Pleine largeur) */}
        <ProfilePhotoCard user={user} />

        {/* 3 & 4. Cartes Informations personnelles et Mot de passe Côte à Côte */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          <InformationsPersonnellesCard user={user} />
          <MotDePasseCard />
        </div>
      </div>
    </div>
  )
}
