"use client"

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Calendar as CalendarIcon, RefreshCw, ChevronLeft, ChevronRight } from "lucide-react"
import { CurrentUser } from "@/components/sidebar"
import { RendezVous, RendezVousListResponse } from "./types"
import { RendezVousTableRow } from "./RendezVousTableRow"
import { useI18n } from "@/lib/i18n/I18nProvider"

interface RendezVousTableViewProps {
  rdvData?: RendezVousListResponse
  isLoading: boolean
  currentPage: number
  setCurrentPage: (updater: (p: number) => number) => void
  totalCount: number
  totalPages: number
  currentUser?: CurrentUser
  todayStr: string
  onOpenConsultationOrigine: (consultationId: number) => void
  onUpdateStatus: (id: number, statut: string) => void
  onEncaisserRow: (rdv: RendezVous) => void
  onOpenConsultation: (rdv: RendezVous) => void
  onOpenEdit: (rdv: RendezVous) => void
  onCancelRdv: (id: number) => void
  onDeleteRdv: (id: number) => void
  onSendReminder: (id: number) => void
  isSendingReminder?: boolean
}

export function RendezVousTableView({
  rdvData,
  isLoading,
  currentPage,
  setCurrentPage,
  totalCount,
  totalPages,
  currentUser,
  todayStr,
  onOpenConsultationOrigine,
  onUpdateStatus,
  onEncaisserRow,
  onOpenConsultation,
  onOpenEdit,
  onCancelRdv,
  onDeleteRdv,
  onSendReminder,
  isSendingReminder = false,
}: RendezVousTableViewProps) {
  const { t } = useI18n()
  return (
    <Card className="border-border/80 shadow-xs rounded-lg overflow-hidden">
      <CardHeader className="border-b border-border/60 bg-muted/20 py-3.5 px-6 flex flex-row items-center justify-between">
        <CardTitle className="text-base font-semibold">{t.agenda.liste.titre}</CardTitle>
        <span className="text-xs text-muted-foreground">
          {t.agenda.liste.pagination
            .replace("{page}", String(currentPage))
            .replace("{total}", String(totalPages))
            .replace("{n}", String(totalCount))}
        </span>
      </CardHeader>
      <CardContent className="p-0">
        {isLoading ? (
          <div className="py-16 text-center text-sm text-muted-foreground">
            <RefreshCw className="mx-auto size-5 animate-spin mb-2 text-primary" />
            {t.agenda.liste.chargement}
          </div>
        ) : !rdvData || rdvData.results.length === 0 ? (
          <div className="py-20 text-center text-sm text-muted-foreground">
            <CalendarIcon className="mx-auto size-10 mb-2 opacity-30" />
            <p className="font-medium text-foreground">{t.agenda.liste.aucun}</p>
            <p className="text-xs mt-1">{t.agenda.liste.aucunAide}</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border/60 bg-muted/30 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  <th className="py-3 px-6">{t.agenda.liste.colDateHeure}</th>
                  <th className="py-3 px-4">{t.commun.patient}</th>
                  <th className="py-3 px-4">{t.commun.medecin}</th>
                  <th className="py-3 px-4">{t.agenda.liste.colType}</th>
                  <th className="py-3 px-4">{t.commun.statut}</th>
                  <th className="py-3 px-4">{t.agenda.liste.colPaiement}</th>
                  <th className="py-3 px-4">{t.agenda.liste.colMotif}</th>
                  <th className="py-3 px-6 text-right">{t.commun.actions}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40">
                {rdvData.results.map((rdv) => (
                  <RendezVousTableRow
                    key={rdv.id}
                    rdv={rdv}
                    currentUser={currentUser}
                    todayStr={todayStr}
                    onOpenConsultationOrigine={onOpenConsultationOrigine}
                    onUpdateStatus={onUpdateStatus}
                    onEncaisserRow={onEncaisserRow}
                    onOpenConsultation={onOpenConsultation}
                    onOpenEdit={onOpenEdit}
                    onCancelRdv={onCancelRdv}
                    onDeleteRdv={onDeleteRdv}
                    onSendReminder={onSendReminder}
                    isSendingReminder={isSendingReminder}
                  />
                ))}
              </tbody>
            </table>
          </div>
        )}

        {totalPages > 1 && (
          <div className="flex items-center justify-between border-t border-border/60 px-6 py-3 bg-muted/10">
            <span className="text-xs text-muted-foreground">
              {t.agenda.liste.affichagePage.replace("{page}", String(currentPage)).replace("{total}", String(totalPages))}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={currentPage <= 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className="flex items-center gap-1 rounded-lg border border-border bg-card px-2.5 py-1.5 text-xs font-medium shadow-xs disabled:opacity-40 hover:bg-muted"
              >
                <ChevronLeft className="size-3.5" />
                {t.commun.precedent}
              </button>
              <span className="text-xs font-semibold px-2">{currentPage}</span>
              <button
                type="button"
                disabled={currentPage >= totalPages}
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                className="flex items-center gap-1 rounded-lg border border-border bg-card px-2.5 py-1.5 text-xs font-medium shadow-xs disabled:opacity-40 hover:bg-muted"
              >
                {t.commun.suivant}
                <ChevronRight className="size-3.5" />
              </button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
