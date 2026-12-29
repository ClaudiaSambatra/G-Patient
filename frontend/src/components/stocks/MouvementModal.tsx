import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Modal } from "./Modal"
import { MouvementMode, StockMedicament } from "./types"
import { useI18n } from "@/lib/i18n/I18nProvider"

interface MouvementModalProps {
  mode: MouvementMode
  medicament: StockMedicament
  quantite: string
  setQuantite: (v: string) => void
  motif: string
  setMotif: (v: string) => void
  onClose: () => void
  onSubmit: () => void
  isPending: boolean
}

export function MouvementModal({
  mode, medicament, quantite, setQuantite, motif, setMotif, onClose, onSubmit, isPending,
}: MouvementModalProps) {
  const { t } = useI18n()
  const entree = mode === "ENTREE"
  const ecart = !entree && quantite !== "" ? Number(quantite) - medicament.quantite : null

  return (
    <Modal titre={entree ? t.stocks.receptionTitre : t.stocks.inventaireTitre} onClose={onClose}>
      <p className="text-sm text-muted-foreground">
        {medicament.libelle} — {t.stocks.enStock.toLocaleLowerCase()} <strong className="text-foreground">{medicament.quantite} {medicament.unite}(s)</strong>
      </p>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          onSubmit()
        }}
        className="mt-4 space-y-3"
      >
        <div className="space-y-1">
          <Label htmlFor="mvt-qte">{entree ? t.stocks.quantiteRecue : t.stocks.quantiteComptee} *</Label>
          <Input id="mvt-qte" type="number" min={entree ? 1 : 0} required value={quantite} onChange={(e) => setQuantite(e.target.value)} />
          {ecart !== null && ecart !== 0 && (
            <p className={`text-xs ${ecart < 0 ? "text-red-600" : "text-emerald-600"}`}>
              {t.stocks.variation} : {ecart > 0 ? "+" : ""}
              {ecart}
            </p>
          )}
        </div>
        <div className="space-y-1">
          <Label htmlFor="mvt-motif">{t.stocks.motif}{entree ? "" : " *"}</Label>
          <Input
            id="mvt-motif"
            required={!entree}
            value={motif}
            onChange={(e) => setMotif(e.target.value)}
            placeholder={entree ? t.stocks.motifLivraison : t.stocks.motifInventaire}
          />
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="outline" onClick={onClose}>
            {t.stocks.annuler}
          </Button>
          <Button type="submit" disabled={isPending}>
            {isPending ? t.stocks.enregistrerEnCours : t.stocks.valider}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
