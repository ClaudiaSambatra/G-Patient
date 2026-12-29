"use client"

import { Search, SlidersHorizontal, X } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { GroupesSanguins } from "./types"
import { useI18n } from "@/lib/i18n/I18nProvider"

export interface MedecinOption {
  id: number
  nom: string
  prenom: string
}

interface PatientFiltersProps {
  search: string
  setSearch: (v: string) => void
  pathologie: string
  setPathologie: (v: string) => void
  medecinId: string
  setMedecinId: (v: string) => void
  sexe: string
  setSexe: (v: string) => void
  groupeSanguin: string
  setGroupeSanguin: (v: string) => void
  dateDebut: string
  setDateDebut: (v: string) => void
  dateFin: string
  setDateFin: (v: string) => void
  medecins: MedecinOption[]
  showAdvanced: boolean
  setShowAdvanced: React.Dispatch<React.SetStateAction<boolean>>
  onResetPage: () => void
  onResetAll: () => void
}

export function PatientFilters({
  search,
  setSearch,
  pathologie,
  setPathologie,
  medecinId,
  setMedecinId,
  sexe,
  setSexe,
  groupeSanguin,
  setGroupeSanguin,
  dateDebut,
  setDateDebut,
  dateFin,
  setDateFin,
  medecins,
  showAdvanced,
  setShowAdvanced,
  onResetPage,
  onResetAll,
}: PatientFiltersProps) {
  const { t } = useI18n()
  const activeAdvancedCount = [pathologie, medecinId, sexe, groupeSanguin, dateDebut, dateFin].filter(
    Boolean
  ).length
  const hasAnyFilter = Boolean(search) || activeAdvancedCount > 0

  return (
    <Card className="border-border/80 shadow-xs rounded-lg p-4 bg-card/60 backdrop-blur-xs space-y-3">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <input
            type="text"
            placeholder={t.patients.placeholderRecherche}
            value={search}
            onChange={(e) => {
              setSearch(e.target.value)
              onResetPage()
            }}
            className="h-10 w-full rounded-xl border border-border bg-background pl-9 pr-3 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/30"
          />
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowAdvanced((v) => !v)}
            className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              showAdvanced || activeAdvancedCount > 0
                ? "border-primary/40 bg-primary/10 text-primary"
                : "border-border bg-background text-foreground hover:bg-muted"
            }`}
          >
            <SlidersHorizontal className="size-3.5" />
            <span>{t.commun.filtresAvances}</span>
            {activeAdvancedCount > 0 && (
              <span className="rounded-full bg-primary px-1.5 py-0.5 text-[10px] font-bold text-primary-foreground">
                {activeAdvancedCount}
              </span>
            )}
          </button>

          {hasAnyFilter && (
            <button
              type="button"
              onClick={onResetAll}
              className="inline-flex items-center gap-1 rounded-xl border border-border bg-background px-3 py-2 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground cursor-pointer"
            >
              <X className="size-3.5" />
              {t.commun.reinitialiser}
            </button>
          )}
        </div>
      </div>

      {showAdvanced && (
        <div className="grid grid-cols-1 gap-3 border-t border-border/60 pt-3 sm:grid-cols-2 lg:grid-cols-5">
          <div className="space-y-1">
            <label className="text-[11px] font-semibold uppercase text-muted-foreground">
              {t.patients.pathologie}
            </label>
            <Input
              value={pathologie}
              onChange={(e) => {
                setPathologie(e.target.value)
                onResetPage()
              }}
              placeholder="Ex: Diabète, HTA..."
              className="h-9 text-xs"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-semibold uppercase text-muted-foreground">
              {t.patients.medecinTraitant}
            </label>
            <select
              value={medecinId}
              onChange={(e) => {
                setMedecinId(e.target.value)
                onResetPage()
              }}
              className="h-9 w-full rounded-md border border-input bg-background px-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="">{t.commun.tous}</option>
              {medecins.map((m) => (
                <option key={m.id} value={m.id.toString()}>
                  Dr. {m.nom} {m.prenom}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <label className="text-[11px] font-semibold uppercase text-muted-foreground">{t.patients.sexe}</label>
              <select
                value={sexe}
                onChange={(e) => {
                  setSexe(e.target.value)
                  onResetPage()
                }}
                className="h-9 w-full rounded-md border border-input bg-background px-2 text-xs focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="">{t.commun.tous}</option>
                <option value="M">M</option>
                <option value="F">F</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[11px] font-semibold uppercase text-muted-foreground">{t.patients.groupeSanguin}</label>
              <select
                value={groupeSanguin}
                onChange={(e) => {
                  setGroupeSanguin(e.target.value)
                  onResetPage()
                }}
                className="h-9 w-full rounded-md border border-input bg-background px-2 text-xs focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="">{t.commun.tous}</option>
                {GroupesSanguins.map((gs) => (
                  <option key={gs} value={gs}>
                    {gs}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-semibold uppercase text-muted-foreground">
              {t.patients.periodeDu}
            </label>
            <Input
              type="date"
              value={dateDebut}
              onChange={(e) => {
                setDateDebut(e.target.value)
                onResetPage()
              }}
              className="h-9 text-xs"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-semibold uppercase text-muted-foreground">{t.patients.periodeAu}</label>
            <Input
              type="date"
              value={dateFin}
              onChange={(e) => {
                setDateFin(e.target.value)
                onResetPage()
              }}
              className="h-9 text-xs"
            />
          </div>
        </div>
      )}
    </Card>
  )
}
