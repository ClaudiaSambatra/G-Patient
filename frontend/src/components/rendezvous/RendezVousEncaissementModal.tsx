"use client"

import { CheckCircle2, XCircle, Printer } from "lucide-react"
import { Button } from "@/components/ui/button"
import { EncaissementModalState } from "./types"
import { useI18n } from "@/lib/i18n/I18nProvider"

interface RendezVousEncaissementModalProps {
  modalState: EncaissementModalState | null
  onClose: () => void
  onEncaisser: (factureId: number) => void
  isEncaisserPending: boolean
  onPrintRecu: (factureId: number) => void
  onRefetch: () => void
}

export function RendezVousEncaissementModal({
  modalState,
  onClose,
  onEncaisser,
  isEncaisserPending,
  onPrintRecu,
  onRefetch,
}: RendezVousEncaissementModalProps) {
  const { t, langue } = useI18n()
  const locale = langue === "mg" ? "mg-MG" : langue === "en" ? "en-US" : "fr-FR"
  if (!modalState?.isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="w-full max-w-md rounded-lg border border-border bg-card p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-border/60 pb-3">
          <h3 className="text-base font-bold flex items-center gap-2">
            <CheckCircle2 className="size-5 text-emerald-600" />
            {modalState.isPaid ? t.agendaForm.encaissement.titrePaye : t.agendaForm.encaissement.titre}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted"
          >
            <XCircle className="size-5" />
          </button>
        </div>

        <div className="mt-4 space-y-3">
          <div className="rounded-xl border border-border/80 bg-muted/20 p-4">
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>{t.commun.patient}</span>
              <span className="font-semibold text-foreground">{modalState.patientNom}</span>
            </div>
            <div className="flex justify-between text-xs text-muted-foreground mt-2">
              <span>{t.agendaForm.encaissement.designation}</span>
              <span className="font-medium text-foreground">{t.agendaForm.encaissement.fraisConsultation}</span>
            </div>
            <div className="flex justify-between items-center text-sm mt-3 pt-3 border-t border-border/60">
              <span className="font-semibold text-foreground">{t.agendaForm.encaissement.montant}</span>
              <span className="text-lg font-bold text-primary">
                {modalState.montant.toLocaleString(locale)} Ar
              </span>
            </div>
          </div>

          {modalState.isPaid ? (
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-xs text-emerald-800 dark:bg-emerald-950/40 dark:border-emerald-900/60 dark:text-emerald-300">
              <p className="font-semibold flex items-center gap-1.5">
                <CheckCircle2 className="size-4 text-emerald-600 shrink-0" />
                {t.agendaForm.encaissement.enregistre}
              </p>
              <p className="mt-1 text-[11px] opacity-90">
                {t.agendaForm.encaissement.confirme}
              </p>
            </div>
          ) : (
            <p className="text-xs text-muted-foreground">
              {t.agendaForm.encaissement.explication}
            </p>
          )}
        </div>

        <div className="flex items-center justify-end gap-2 pt-4 mt-4 border-t border-border/60">
          {modalState.isPaid ? (
            <>
              <Button
                type="button"
                onClick={() => onPrintRecu(modalState.factureId)}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold flex items-center gap-1.5"
              >
                <Printer className="size-4" />
                {t.agendaForm.encaissement.imprimerRecu}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  onClose()
                  onRefetch()
                }}
              >
                {t.commun.fermer}
              </Button>
            </>
          ) : (
            <>
              <Button type="button" variant="outline" onClick={onClose}>
                {t.agendaForm.encaissement.plusTard}
              </Button>
              <Button
                type="button"
                disabled={isEncaisserPending}
                onClick={() => onEncaisser(modalState.factureId)}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold flex items-center gap-1.5"
              >
                <CheckCircle2 className="size-4" />
                {isEncaisserPending ? t.agendaForm.encaissement.enCours : t.agendaForm.encaissement.maintenant}
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
