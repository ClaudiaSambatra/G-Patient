import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Prohibit, X } from "@phosphor-icons/react"
import { DemandeExamen } from "./types"
import { useI18n } from "@/lib/i18n/I18nProvider"

interface ExamenCancelModalProps {
  isOpen: boolean
  demande: DemandeExamen | null
  motif: string
  setMotif: (v: string) => void
  onClose: () => void
  onSubmit: (e: React.FormEvent) => void
  isPending: boolean
}

export function ExamenCancelModal({
  isOpen,
  demande,
  motif,
  setMotif,
  onClose,
  onSubmit,
  isPending,
}: ExamenCancelModalProps) {
  const { t } = useI18n()
  if (!isOpen || !demande) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="w-full max-w-md rounded-xl border border-border bg-card p-6 shadow-2xl space-y-4">
        <div className="flex items-center justify-between border-b border-border/60 pb-3">
          <h3 className="text-base font-bold flex items-center gap-2 text-red-600 dark:text-red-400">
            <Prohibit size={22} weight="duotone" />
            {t.examens.annulation.titre} {demande.numero}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-1 text-muted-foreground hover:bg-muted"
          >
            <X size={18} weight="bold" />
          </button>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          <p className="text-xs text-muted-foreground leading-relaxed">
            {t.examens.annulation.explication}
          </p>

          <div>
            <Label
              htmlFor="cancel-motif"
              className="font-semibold text-xs text-foreground"
            >
              {t.examens.annulation.motif}
            </Label>
            <Textarea
              id="cancel-motif"
              required
              rows={3}
              placeholder={t.examens.annulation.placeholderMotif}
              value={motif}
              onChange={(e) => setMotif(e.target.value)}
              className="mt-1.5 rounded-xl text-xs"
            />
          </div>

          <div className="flex justify-end gap-2.5 pt-3 border-t border-border/60">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="rounded-xl"
            >
              {t.commun.fermer}
            </Button>
            <Button
              type="submit"
              disabled={isPending}
              className="bg-red-600 hover:bg-red-700 text-white font-semibold rounded-xl"
            >
              {isPending ? t.examens.annulation.enCours : t.examens.annulation.confirmer}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
