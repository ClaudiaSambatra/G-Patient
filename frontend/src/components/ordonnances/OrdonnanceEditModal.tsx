import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Pencil, XCircle, ShieldAlert } from "lucide-react"
import { Ordonnance, LigneOrdonnance } from "./types"
import { OrdonnanceLignesForm } from "./OrdonnanceLignesForm"
import { useI18n } from "@/lib/i18n/I18nProvider"

interface OrdonnanceEditModalProps {
  isOpen: boolean
  ordonnance: Ordonnance | null
  motif: string
  setMotif: (motif: string) => void
  onClose: () => void
  onSubmit: (e: React.FormEvent) => void
  isPending: boolean
  formLignes: LigneOrdonnance[]
  onAddLine: () => void
  onUpdateLine: (index: number, field: keyof LigneOrdonnance, value: string) => void
  onRemoveLine: (index: number) => void
}

export function OrdonnanceEditModal({
  isOpen,
  ordonnance,
  motif,
  setMotif,
  onClose,
  onSubmit,
  isPending,
  formLignes,
  onAddLine,
  onUpdateLine,
  onRemoveLine,
}: OrdonnanceEditModalProps) {
  const { t } = useI18n()
  if (!isOpen || !ordonnance) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="w-full max-w-3xl rounded-xl border border-border bg-card p-6 sm:p-7 shadow-2xl max-h-[92vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-border/60 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600">
              <Pencil className="size-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-foreground">
                {t.ordonnances.correction.titre} {ordonnance.numero}
              </h3>
              <p className="text-xs text-muted-foreground">
                {t.ordonnances.correction.patient}{" "}
                <strong>
                  {ordonnance.patient_nom} {ordonnance.patient_prenom}
                </strong>
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-xl p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
          >
            <XCircle className="size-5" />
          </button>
        </div>

        <form onSubmit={onSubmit} className="mt-5 flex flex-col gap-5">
          {/* Alerte et Motif de correction obligatoire */}
          <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-4 space-y-2">
            <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 font-semibold text-xs">
              <ShieldAlert className="size-4" />
              {t.ordonnances.correction.tracabilite}
            </div>
            <p className="text-xs text-muted-foreground">
              {t.ordonnances.correction.explication}
            </p>
            <div className="space-y-1 pt-1">
              <Label className="text-xs font-bold text-foreground">
                {t.ordonnances.correction.motif}
              </Label>
              <Textarea
                required
                rows={2}
                placeholder={t.ordonnances.correction.placeholderMotif}
                value={motif}
                onChange={(e) => setMotif(e.target.value)}
                className="rounded-xl text-xs bg-background"
              />
            </div>
          </div>

          <OrdonnanceLignesForm
            lignes={formLignes}
            onAddLine={onAddLine}
            onUpdateLine={onUpdateLine}
            onRemoveLine={onRemoveLine}
            title={t.ordonnances.lignes.titreCorrection}
          />

          <div className="flex justify-end gap-3 pt-4 border-t border-border/60">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="rounded-xl"
            >
              {t.commun.annuler}
            </Button>
            <Button
              type="submit"
              disabled={isPending || !motif.trim()}
              className="bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-xl"
            >
              {isPending ? t.ordonnances.correction.enregistrement : t.ordonnances.correction.enregistrer}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
