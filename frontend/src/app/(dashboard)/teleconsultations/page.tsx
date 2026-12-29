"use client"

import { useMemo, useState } from "react"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { CalendarDays, Check, Copy, LoaderCircle, Plus, Video, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CurrentUser } from "@/components/sidebar"
import { apiClient } from "@/lib/api-client"
import { useI18n } from "@/lib/i18n/I18nProvider"

type Seance = {
  id: number
  rendez_vous: number
  patient_id: number
  patient_nom: string
  medecin_id: number
  medecin_nom: string
  date_heure: string
  statut: "PLANIFIEE" | "EN_COURS" | "TERMINEE" | "ANNULEE"
  notes: string
  token: string
  lien_patient: string
}

type RendezVousOption = {
  id: number
  date_heure: string
  statut: string
  type: string
  patient_nom: string
  medecin_nom: string
}

function lienPatient(seance: Seance) {
  return seance.lien_patient.startsWith("http")
    ? seance.lien_patient
    : `${window.location.origin}${seance.lien_patient}`
}

export default function TeleconsultationsPage() {
  const { langue, t } = useI18n()
  const queryClient = useQueryClient()
  const [creationOuverte, setCreationOuverte] = useState(false)
  const [rendezVous, setRendezVous] = useState("")
  const [notification, setNotification] = useState("")
  const [copieId, setCopieId] = useState<number | null>(null)
  const [notesEdition, setNotesEdition] = useState<number | null>(null)
  const [notes, setNotes] = useState("")
  const locale = langue === "mg" ? "mg-MG" : langue === "en" ? "en-US" : "fr-FR"

  const me = useQuery<CurrentUser>({
    queryKey: ["me"],
    queryFn: async () => (await apiClient.get<CurrentUser>("/accounts/me/")).data,
  })
  const sessions = useQuery({
    queryKey: ["teleconsultations"],
    queryFn: async () => {
      const { data } = await apiClient.get<{ results: Seance[] } | Seance[]>("/teleconsultations/?page_size=100")
      return Array.isArray(data) ? data : data.results
    },
    refetchInterval: 15000,
  })
  const appointments = useQuery({
    queryKey: ["teleconsultation-rendezvous"],
    enabled: creationOuverte,
    queryFn: async () => {
      const today = new Date()
      const dateDebut = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`
      const { data } = await apiClient.get<{ results: RendezVousOption[] } | RendezVousOption[]>(
        `/rendezvous/?type=CONSULTATION&date_debut=${dateDebut}&page_size=100`,
      )
      return Array.isArray(data) ? data : data.results
    },
  })

  const rendezVousEligibles = useMemo(() => {
    const dejaLies = new Set((sessions.data || []).map((seance) => seance.rendez_vous))
    return (appointments.data || []).filter(
      (rdv) => ["PLANIFIE", "CONFIRME"].includes(rdv.statut) &&
        new Date(rdv.date_heure) >= new Date() && !dejaLies.has(rdv.id),
    )
  }, [appointments.data, sessions.data])

  function notifier(message: string) {
    setNotification(message)
    window.setTimeout(() => setNotification((courant) => (courant === message ? "" : courant)), 5000)
  }

  function actualiser() {
    void queryClient.invalidateQueries({ queryKey: ["teleconsultations"] })
  }

  const creer = useMutation({
    mutationFn: () => apiClient.post("/teleconsultations/", { rendez_vous: Number(rendezVous) }),
    onSuccess: () => {
      setCreationOuverte(false)
      setRendezVous("")
      notifier(t.teleconsultations.creationReussie)
      actualiser()
    },
    onError: () => notifier(t.teleconsultations.erreurCreation),
  })

  const actionSeance = useMutation({
    mutationFn: ({ id, action }: { id: number; action: "demarrer" | "terminer" | "annuler" }) =>
      apiClient.post(`/teleconsultations/${id}/${action}/`),
    onSuccess: (_data, variables) => {
      actualiser()
      if (variables.action === "annuler") notifier(t.teleconsultations.annulationConfirmee)
    },
    onError: (_error, variables) => {
      const message = variables.action === "demarrer"
        ? t.teleconsultations.demarrageErreur
        : variables.action === "terminer"
          ? t.teleconsultations.finErreur
          : t.teleconsultations.erreurChargement
      notifier(message)
    },
  })

  const enregistrerNotes = useMutation({
    mutationFn: ({ id, value }: { id: number; value: string }) =>
      apiClient.patch(`/teleconsultations/${id}/`, { notes: value }),
    onSuccess: () => {
      setNotesEdition(null)
      notifier(t.teleconsultations.notesEnregistrees)
      actualiser()
    },
    onError: () => notifier(t.teleconsultations.erreurChargement),
  })

  async function copierLien(seance: Seance) {
    try {
      await navigator.clipboard.writeText(lienPatient(seance))
      setCopieId(seance.id)
      window.setTimeout(() => setCopieId((id) => (id === seance.id ? null : id)), 2500)
    } catch {
      notifier(t.teleconsultations.erreurChargement)
    }
  }

  const isDoctor = me.data?.role === "MEDECIN"
  const isAdmin = me.data?.role === "ADMIN" || me.data?.is_superuser

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
      {notification && (
        <div role="status" className="fixed right-5 top-5 z-50 rounded-xl border border-border bg-card px-4 py-3 text-sm shadow-xl">
          {notification}
        </div>
      )}

      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-bold tracking-tight sm:text-3xl">
            <Video className="size-7 text-primary" /> {t.teleconsultations.titre}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">{t.teleconsultations.sousTitre}</p>
        </div>
        <div className="flex gap-2">
          <Button type="button" variant="outline" onClick={actualiser}>
            {t.teleconsultations.actualiser}
          </Button>
          <Button type="button" onClick={() => setCreationOuverte(true)}>
            <Plus className="mr-1.5 size-4" /> {t.teleconsultations.nouvelleSeance}
          </Button>
        </div>
      </header>

      {creationOuverte && (
        <section className="rounded-xl border border-border bg-card p-4 shadow-sm sm:p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold">{t.teleconsultations.nouvelleSeance}</h2>
            <button type="button" onClick={() => setCreationOuverte(false)} aria-label={t.commun.fermer}>
              <X className="size-5 text-muted-foreground" />
            </button>
          </div>
          <form
            className="flex flex-col gap-3 sm:flex-row"
            onSubmit={(event) => {
              event.preventDefault()
              if (rendezVous) creer.mutate()
            }}
          >
            <select
              required
              value={rendezVous}
              onChange={(event) => setRendezVous(event.target.value)}
              className="h-10 min-w-0 flex-1 rounded-lg border border-input bg-background px-3 text-sm"
            >
              <option value="">{t.teleconsultations.selectionnerRdv}</option>
              {rendezVousEligibles.map((rdv) => (
                <option key={rdv.id} value={rdv.id}>
                  #{rdv.id} · {rdv.patient_nom} · {new Date(rdv.date_heure).toLocaleString(locale)} · {rdv.medecin_nom}
                </option>
              ))}
            </select>
            <Button type="submit" disabled={!rendezVous || creer.isPending || appointments.isLoading}>
              {creer.isPending && <LoaderCircle className="mr-2 size-4 animate-spin" />}
              {t.commun.enregistrer}
            </Button>
          </form>
          {!appointments.isLoading && rendezVousEligibles.length === 0 && (
            <p className="mt-3 text-sm text-muted-foreground">{t.teleconsultations.aucunRdvEligible}</p>
          )}
        </section>
      )}

      {sessions.isLoading ? (
        <div className="flex items-center justify-center gap-2 py-16 text-sm text-muted-foreground">
          <LoaderCircle className="size-4 animate-spin" /> {t.teleconsultations.chargement}
        </div>
      ) : sessions.isError ? (
        <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-6 text-center text-sm text-destructive">
          {t.teleconsultations.erreurChargement}
        </div>
      ) : sessions.data?.length ? (
        <div className="space-y-3">
          {sessions.data.map((seance) => {
            const peutGerer = isAdmin || (isDoctor && me.data?.medecin_id === seance.medecin_id)
            const peutAnnuler = peutGerer || me.data?.role === "SECRETAIRE"
            return (
              <article key={seance.id} className="rounded-xl border border-border bg-card p-4 shadow-sm sm:p-5">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-semibold">{seance.patient_nom}</h2>
                      <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                        seance.statut === "EN_COURS" ? "bg-emerald-100 text-emerald-800" :
                        seance.statut === "ANNULEE" ? "bg-muted text-muted-foreground" :
                        seance.statut === "TERMINEE" ? "bg-blue-100 text-blue-800" : "bg-amber-100 text-amber-800"
                      }`}>
                        {t.teleconsultations.statuts[seance.statut]}
                      </span>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5"><CalendarDays className="size-4" />{new Date(seance.date_heure).toLocaleString(locale)}</span>
                      <span>{seance.medecin_nom}</span>
                    </div>
                    {notesEdition === seance.id ? (
                      <div className="mt-3 flex max-w-2xl flex-col gap-2 sm:flex-row">
                        <textarea
                          value={notes}
                          onChange={(event) => setNotes(event.target.value)}
                          aria-label={t.teleconsultations.notesSeance}
                          rows={2}
                          className="min-w-0 flex-1 rounded-lg border border-input bg-background px-3 py-2 text-sm"
                        />
                        <Button type="button" size="sm" onClick={() => enregistrerNotes.mutate({ id: seance.id, value: notes })} disabled={enregistrerNotes.isPending}>
                          {t.teleconsultations.enregistrerNotes}
                        </Button>
                        <Button type="button" size="sm" variant="outline" onClick={() => setNotesEdition(null)}>
                          {t.commun.annuler}
                        </Button>
                      </div>
                    ) : seance.notes ? (
                      <p className="mt-3 whitespace-pre-wrap text-sm text-muted-foreground">{seance.notes}</p>
                    ) : null}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {seance.statut === "PLANIFIEE" && peutGerer && (
                      <Button size="sm" onClick={() => actionSeance.mutate({ id: seance.id, action: "demarrer" })} disabled={actionSeance.isPending}>
                        <Video className="mr-1.5 size-4" /> {t.teleconsultations.demarrer}
                      </Button>
                    )}
                    {seance.statut === "EN_COURS" && (
                      <Button asChild size="sm">
                        <a href={lienPatient(seance)} target="_blank" rel="noreferrer"><Video className="mr-1.5 size-4" />{t.teleconsultations.rejoindreSalle}</a>
                      </Button>
                    )}
                    {seance.statut !== "ANNULEE" && seance.statut !== "TERMINEE" && (
                      <Button type="button" size="sm" variant="outline" onClick={() => void copierLien(seance)}>
                        {copieId === seance.id ? <Check className="mr-1.5 size-4" /> : <Copy className="mr-1.5 size-4" />}
                        {copieId === seance.id ? t.teleconsultations.lienCopie : t.teleconsultations.copierLienPatient}
                      </Button>
                    )}
                    {peutGerer && seance.statut === "EN_COURS" && (
                      <Button type="button" size="sm" variant="outline" onClick={() => actionSeance.mutate({ id: seance.id, action: "terminer" })} disabled={actionSeance.isPending}>
                        {t.teleconsultations.terminer}
                      </Button>
                    )}
                    {peutAnnuler && !["ANNULEE", "TERMINEE"].includes(seance.statut) && (
                      <Button type="button" size="sm" variant="ghost" onClick={() => actionSeance.mutate({ id: seance.id, action: "annuler" })} disabled={actionSeance.isPending}>
                        {t.teleconsultations.annuler}
                      </Button>
                    )}
                    {peutGerer && notesEdition !== seance.id && seance.statut !== "ANNULEE" && (
                      <Button type="button" size="sm" variant="ghost" onClick={() => { setNotes(seance.notes); setNotesEdition(seance.id) }}>
                        {t.teleconsultations.notesSeance}
                      </Button>
                    )}
                  </div>
                </div>
                {seance.statut === "PLANIFIEE" && (
                  <p className="mt-3 text-xs text-muted-foreground">{t.teleconsultations.enAttenteActivation}</p>
                )}
              </article>
            )
          })}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-border px-6 py-14 text-center text-sm text-muted-foreground">
          {t.teleconsultations.aucuneSeance}
        </div>
      )}
    </main>
  )
}
