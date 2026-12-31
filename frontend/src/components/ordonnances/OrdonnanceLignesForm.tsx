import { useQuery } from "@tanstack/react-query"
import { apiClient } from "@/lib/api-client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Plus, Trash2 } from "lucide-react"
import { LigneOrdonnance, FORMES_PHARMACEUTIQUES, VOIES_ADMINISTRATION } from "./types"
import { StockMedicament, formatAriary } from "@/components/stocks/types"
import { MedicamentCombobox } from "./MedicamentCombobox"
import { useI18n } from "@/lib/i18n/I18nProvider"

interface OrdonnanceLignesFormProps {
  lignes: LigneOrdonnance[]
  onAddLine: () => void
  onUpdateLine: (index: number, field: keyof LigneOrdonnance, value: string) => void
  onRemoveLine: (index: number) => void
  title?: string
}

export function OrdonnanceLignesForm({
  lignes,
  onAddLine,
  onUpdateLine,
  onRemoveLine,
  title,
}: OrdonnanceLignesFormProps) {
  const { t, langue } = useI18n()
  const locale = langue === "mg" ? "mg-MG" : langue === "en" ? "en-US" : "fr-FR"
  // Catalogue de la pharmacie du cabinet (médicaments actifs)
  const { data: catalogue = [] } = useQuery({
    queryKey: ["stocks", "catalogue-actif"],
    queryFn: async () => {
      const { data } = await apiClient.get<{ results: StockMedicament[] }>("/stocks/medicaments/?actif=1&page_size=500")
      return data.results || []
    },
  })

  const choisirDansLeStock = (idx: number, med: StockMedicament) => {
    onUpdateLine(idx, "medicament_stock", String(med.id))
    onUpdateLine(idx, "medicament", med.nom)
    onUpdateLine(idx, "dosage", med.dosage)
    if (med.forme) onUpdateLine(idx, "forme", med.forme)
    if (!lignes[idx].quantite) onUpdateLine(idx, "quantite", "1")
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {title ?? t.ordonnances.lignes.titreDefaut} ({lignes.length})
        </Label>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onAddLine}
          className="h-8 gap-1.5 text-xs text-primary border-primary/30 hover:bg-primary/10 rounded-lg"
        >
          <Plus className="size-3.5" /> {t.ordonnances.lignes.ajouter}
        </Button>
      </div>

      <div className="space-y-3">
        {lignes.map((ligne, idx) => (
          <div
            key={idx}
            className="rounded-lg border border-border/80 bg-muted/20 p-4 space-y-3 relative"
          >
            <div className="flex items-center justify-between border-b border-border/40 pb-2">
              <span className="text-xs font-bold text-foreground">
                {t.ordonnances.lignes.numero}{idx + 1}
              </span>
              {lignes.length > 1 && (
                <button
                  type="button"
                  onClick={() => onRemoveLine(idx)}
                  className="text-xs text-destructive hover:text-destructive/80 flex items-center gap-1"
                >
                  <Trash2 className="size-3.5" /> {t.ordonnances.lignes.supprimer}
                </button>
              )}
            </div>

            {(() => {
              const stockId = ligne.medicament_stock ? String(ligne.medicament_stock) : ""
              const med = catalogue.find((m) => String(m.id) === stockId)
              const quantite = Number(ligne.quantite || 1)
              return (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="sm:col-span-2 space-y-1">
                      <Label htmlFor={`ligne-${idx}-medicament`} className="text-xs">
                        {t.ordonnances.lignes.medicament}
                      </Label>
                      <MedicamentCombobox
                        id={`ligne-${idx}-medicament`}
                        value={ligne.medicament}
                        stockId={stockId}
                        catalogue={catalogue}
                        onChoisirStock={(m) => choisirDansLeStock(idx, m)}
                        onTexteLibre={(texte) => {
                          onUpdateLine(idx, "medicament", texte)
                          if (stockId) onUpdateLine(idx, "medicament_stock", "")
                        }}
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-xs">{t.ordonnances.lignes.dosage}</Label>
                      <Input
                        readOnly={Boolean(stockId)}
                        placeholder={t.ordonnances.lignes.placeholderDosage}
                        value={ligne.dosage || ""}
                        onChange={(e) => onUpdateLine(idx, "dosage", e.target.value)}
                        className="rounded-xl h-9 read-only:bg-muted/60 read-only:text-muted-foreground"
                      />
                    </div>
                  </div>

                  {med && (
                    <div className="flex flex-wrap items-end gap-3 rounded-md border border-primary/20 bg-primary/5 px-3 py-2.5">
                      <div className="space-y-1">
                        <Label className="text-xs">{t.ordonnances.lignes.quantite} ({med.unite})</Label>
                        <Input
                          type="number"
                          min="1"
                          required
                          value={ligne.quantite ?? "1"}
                          onChange={(e) => onUpdateLine(idx, "quantite", e.target.value)}
                          className="rounded-xl h-9 w-28"
                        />
                      </div>
                      <p className="pb-2 text-xs text-muted-foreground">
                        {t.ordonnances.lignes.delivreCabinet} · {med.quantite} {t.ordonnances.lignes.enStock} ·{" "}
                        {formatAriary(Number(med.prix_unitaire) * quantite, locale)}
                        {quantite > med.quantite && (
                          <span className="ml-1 font-medium text-amber-700">· {t.ordonnances.lignes.stockInsuffisant}</span>
                        )}
                      </p>
                    </div>
                  )}
                </>
              )
            })()}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="space-y-1">
                <Label className="text-xs">{t.ordonnances.lignes.forme}</Label>
                <select
                  disabled={Boolean(ligne.medicament_stock)}
                  value={ligne.forme || "Comprimé"}
                  onChange={(e) => onUpdateLine(idx, "forme", e.target.value)}
                  className="flex h-9 w-full rounded-xl border border-input bg-background px-3 py-1.5 text-xs shadow-xs focus:outline-none focus:ring-1 focus:ring-ring disabled:opacity-70"
                >
                  {FORMES_PHARMACEUTIQUES.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1">
                <Label className="text-xs">{t.ordonnances.lignes.doseParPrise}</Label>
                <Input
                  placeholder={t.ordonnances.lignes.placeholderDose}
                  value={ligne.dose_par_prise || ""}
                  onChange={(e) => onUpdateLine(idx, "dose_par_prise", e.target.value)}
                  className="rounded-xl h-9"
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs">{t.ordonnances.lignes.voie}</Label>
                <select
                  value={ligne.voie_administration || "ORALE"}
                  onChange={(e) => onUpdateLine(idx, "voie_administration", e.target.value)}
                  className="flex h-9 w-full rounded-xl border border-input bg-background px-3 py-1.5 text-xs shadow-xs focus:outline-none focus:ring-1 focus:ring-ring"
                >
                  {VOIES_ADMINISTRATION.map((v) => (
                    <option key={v} value={v}>
                      {t.ordonnances.lignes.voies[v]}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label className="text-xs">{t.ordonnances.lignes.frequence}</Label>
                <Input
                  required
                  placeholder={t.ordonnances.lignes.placeholderFrequence}
                  value={ligne.frequence || ""}
                  onChange={(e) => onUpdateLine(idx, "frequence", e.target.value)}
                  className="rounded-xl h-9"
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs">{t.ordonnances.lignes.duree}</Label>
                <Input
                  required
                  placeholder={t.ordonnances.lignes.placeholderDuree}
                  value={ligne.duree || ""}
                  onChange={(e) => onUpdateLine(idx, "duree", e.target.value)}
                  className="rounded-xl h-9"
                />
              </div>
            </div>

            <div className="space-y-1">
              <Label className="text-xs">{t.ordonnances.lignes.instructions}</Label>
              <Input
                placeholder={t.ordonnances.lignes.placeholderInstructions}
                value={ligne.instructions || ""}
                onChange={(e) => onUpdateLine(idx, "instructions", e.target.value)}
                className="rounded-xl h-9"
              />
            </div>
          </div>
        ))}
      </div>

      <Button
        type="button"
        variant="outline"
        onClick={onAddLine}
        className="w-full gap-1.5 border-dashed text-xs text-primary hover:bg-primary/10 rounded-lg"
      >
        <Plus className="size-3.5" /> {t.ordonnances.lignes.ajouterAutre}
      </Button>
    </div>
  )
}
