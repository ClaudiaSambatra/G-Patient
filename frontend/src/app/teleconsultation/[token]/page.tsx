"use client"

import { useParams } from "next/navigation"
import { useQuery } from "@tanstack/react-query"
import { LoaderCircle, Video } from "lucide-react"
import { apiClient } from "@/lib/api-client"
import { useI18n } from "@/lib/i18n/I18nProvider"
import { JitsiRoom } from "@/components/teleconsultations/JitsiRoom"

type AccesSalle = {
  statut: "PLANIFIEE" | "EN_COURS" | "TERMINEE" | "ANNULEE"
  date_heure: string
  room_id: string | null
  jitsi_base_url: string
}

export default function TeleconsultationJoinPage() {
  const { langue, t } = useI18n()
  const { token } = useParams<{ token: string }>()
  const locale = langue === "mg" ? "mg-MG" : langue === "en" ? "en-US" : "fr-FR"
  const salle = useQuery({
    queryKey: ["teleconsultation-publique", token],
    queryFn: async () => (await apiClient.post<AccesSalle>("/teleconsultations/public/", { token })).data,
    retry: false,
    refetchInterval: (query) => ["PLANIFIEE", "EN_COURS"].includes(query.state.data?.statut || "") ? 8000 : false,
  })

  return (
    <main className="flex min-h-screen flex-col bg-slate-950 text-white">
      <header className="flex items-center gap-3 border-b border-white/10 px-5 py-4 sm:px-8">
        <div className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
          <Video className="size-5" />
        </div>
        <div>
          <h1 className="font-semibold">{t.teleconsultations.publicTitre}</h1>
          <p className="text-xs text-slate-300">{t.teleconsultations.publicSousTitre}</p>
        </div>
      </header>

      {salle.isPending ? (
        <div className="flex flex-1 items-center justify-center gap-2 text-sm text-slate-300">
          <LoaderCircle className="size-4 animate-spin" /> {t.teleconsultations.chargement}
        </div>
      ) : salle.isError ? (
        <div className="flex flex-1 items-center justify-center p-6 text-center">
          <p role="alert" className="max-w-md rounded-xl border border-rose-300/20 bg-rose-300/10 p-5 text-sm text-rose-100">
            {t.teleconsultations.publicInvalide}
          </p>
        </div>
      ) : salle.data?.statut === "EN_COURS" && salle.data.room_id ? (
        <div className="flex flex-1 flex-col p-2 sm:p-4">
          <p className="mb-2 px-2 text-xs text-slate-300">
            {new Date(salle.data.date_heure).toLocaleString(locale)}
          </p>
          <JitsiRoom
            key={salle.data.room_id}
            baseUrl={salle.data.jitsi_base_url}
            roomId={salle.data.room_id}
            language={langue}
            unavailableMessage={t.teleconsultations.videoError}
          />
        </div>
      ) : salle.data?.statut === "PLANIFIEE" ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-3 p-6 text-center">
          <LoaderCircle className="size-8 animate-spin text-primary" />
          <p className="max-w-md text-sm text-slate-200">{t.teleconsultations.enAttenteActivation}</p>
          <p className="text-xs text-slate-400">{new Date(salle.data.date_heure).toLocaleString(locale)}</p>
        </div>
      ) : (
        <div className="flex flex-1 items-center justify-center p-6 text-center">
          <p className="max-w-md rounded-xl border border-white/10 bg-white/5 p-5 text-sm text-slate-200">
            {t.teleconsultations.publicTerminee}
          </p>
        </div>
      )}
    </main>
  )
}
