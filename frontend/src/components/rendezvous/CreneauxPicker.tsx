import { useQuery } from "@tanstack/react-query"
import { AlertTriangle, Clock } from "lucide-react"
import { apiClient } from "@/lib/api-client"
import { useI18n } from "@/lib/i18n/I18nProvider"

interface Creneaux {
  duree_minutes: number
  horaires_definis: boolean
  absence: string | null
  creneaux: string[]
}

interface CreneauxPickerProps {
  medecinId: string | number
  date: string
  heure: string
  onChoisir: (heure: string) => void
}

/** Créneaux libres de 15 minutes du médecin pour la date choisie : un clic remplit l'heure. */
export function CreneauxPicker({ medecinId, date, heure, onChoisir }: CreneauxPickerProps) {
  const { t } = useI18n()
  const actif = Boolean(medecinId && date)
  const { data, isLoading } = useQuery({
    queryKey: ["planning-creneaux", String(medecinId), date],
    queryFn: async () =>
      (await apiClient.get<Creneaux>(`/planning/creneaux/?medecin=${medecinId}&date=${date}`)).data,
    enabled: actif,
  })

  if (!actif) {
    return <p className="text-xs text-muted-foreground">{t.agenda.creneaux.choisir}</p>
  }
  if (isLoading || !data) {
    return <p className="text-xs text-muted-foreground">{t.agenda.creneaux.recherche}</p>
  }
  if (data.absence) {
    return (
      <p className="flex items-center gap-1.5 text-xs font-semibold text-rose-600">
        <AlertTriangle className="size-4 shrink-0" />
        {t.agenda.creneaux.absent.replace("{motif}", data.absence.toLowerCase())}
      </p>
    )
  }
  if (data.creneaux.length === 0) {
    return (
      <p className="flex items-center gap-1.5 text-xs font-semibold text-amber-700">
        <AlertTriangle className="size-4 shrink-0" />
        {t.agenda.creneaux.aucun}{data.horaires_definis ? t.agenda.creneaux.journeeComplete : ""}.
      </p>
    )
  }

  return (
    <div className="space-y-1.5">
      <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <Clock className="size-3.5" />
        {t.agenda.creneaux.libres.replace("{n}", String(data.creneaux.length)).replace("{duree}", String(data.duree_minutes))}
        {!data.horaires_definis && t.agenda.creneaux.horairesNonRenseignes}
      </p>
      <div className="grid max-h-36 grid-cols-5 gap-1.5 overflow-y-auto sm:grid-cols-6">
        {data.creneaux.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => onChoisir(c)}
            className={`rounded-md border px-1.5 py-1 text-xs font-medium tabular-nums transition-colors ${
              heure === c
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card hover:border-primary/50 hover:bg-primary/5"
            }`}
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  )
}
