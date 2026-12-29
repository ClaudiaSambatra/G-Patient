import { useQuery } from "@tanstack/react-query"
import { apiClient } from "@/lib/api-client"
import { Modal } from "./Modal"
import { MouvementStock, StockMedicament } from "./types"
import { useI18n } from "@/lib/i18n/I18nProvider"

export function HistoriqueModal({ medicament, onClose }: { medicament: StockMedicament; onClose: () => void }) {
  const { langue, t } = useI18n()
  const locale = langue === "mg" ? "mg-MG" : langue === "en" ? "en-US" : "fr-FR"
  const { data, isLoading } = useQuery({
    queryKey: ["stock-mouvements", medicament.id],
    queryFn: async () => {
      const { data } = await apiClient.get<{ results: MouvementStock[] }>(`/stocks/mouvements/?medicament=${medicament.id}`)
      return data.results || []
    },
  })

  return (
    <Modal titre={`${t.stocks.historiqueTitre} — ${medicament.libelle}`} onClose={onClose} large>
      {isLoading ? (
        <p className="py-6 text-center text-sm text-muted-foreground">{t.commun.chargement}</p>
      ) : !data || data.length === 0 ? (
        <p className="py-6 text-center text-sm text-muted-foreground">{t.stocks.aucunMouvement}</p>
      ) : (
        <table className="w-full text-sm">
          <thead className="text-left text-xs uppercase tracking-wide text-muted-foreground">
            <tr className="border-b border-border">
              <th className="py-2 font-medium">{t.stocks.date}</th>
              <th className="py-2 font-medium">{t.stocks.type}</th>
              <th className="py-2 font-medium">{t.stocks.variation}</th>
              <th className="py-2 font-medium">{t.stocks.stock}</th>
              <th className="py-2 font-medium">{t.stocks.motifAuteur}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {data.map((m) => (
              <tr key={m.id}>
                <td className="py-2 pr-2 whitespace-nowrap text-xs">{new Date(m.date).toLocaleString(locale)}</td>
                <td className="py-2 pr-2 text-xs">{m.type === "ENTREE" ? t.stocks.entree : m.type === "SORTIE" ? t.stocks.sortie : t.stocks.ajustement}</td>
                <td className={`py-2 pr-2 font-semibold ${m.quantite < 0 ? "text-red-600" : "text-emerald-600"}`}>
                  {m.quantite > 0 ? "+" : ""}
                  {m.quantite}
                </td>
                <td className="py-2 pr-2">{m.quantite_apres}</td>
                <td className="py-2 text-xs text-muted-foreground">
                  {m.motif}
                  {m.auteur_nom && <span className="block">{t.stocks.par} {m.auteur_nom}</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </Modal>
  )
}
