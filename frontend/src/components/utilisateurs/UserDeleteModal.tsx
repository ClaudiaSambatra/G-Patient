import { AlertCircle } from "lucide-react"
import { Utilisateur } from "./types"
import { useI18n } from "@/lib/i18n/I18nProvider"

interface UserDeleteModalProps {
  user: Utilisateur | null
  onClose: () => void
  onConfirm: () => void
  isPending: boolean
}

export function UserDeleteModal({
  user,
  onClose,
  onConfirm,
  isPending,
}: UserDeleteModalProps) {
  const { t } = useI18n()
  if (!user) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="w-full max-w-md rounded-lg border border-border bg-card p-6 shadow-2xl animate-in zoom-in-95 duration-200">
        <div className="flex items-center gap-3 text-destructive mb-3">
          <div className="flex size-10 items-center justify-center rounded-xl bg-destructive/10">
            <AlertCircle className="size-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-foreground">{t.utilisateurs.suppression.titre}</h3>
            <p className="text-xs text-muted-foreground">{t.utilisateurs.suppression.irreversible}</p>
          </div>
        </div>

        <p className="text-sm text-foreground mt-2">
          {t.utilisateurs.suppression.confirmation}{" "}
          <span className="font-bold">
            {user.first_name || user.last_name
              ? `${user.first_name} ${user.last_name}`
              : `@${user.username}`}
          </span>{" "}
          (@{user.username}) ?
        </p>

        <p className="text-xs text-muted-foreground mt-2">
          {t.utilisateurs.suppression.revocation}
        </p>

        <div className="flex items-center justify-end gap-3 pt-6">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-border px-4 py-2 text-sm font-medium text-foreground hover:bg-muted cursor-pointer"
          >
            {t.commun.annuler}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isPending}
            id="btn-confirm-delete-user"
            className="flex items-center gap-2 rounded-xl bg-destructive px-5 py-2 text-sm font-semibold text-white shadow-md hover:bg-destructive/90 disabled:opacity-50 cursor-pointer"
          >
            {isPending ? t.utilisateurs.suppression.enCours : t.utilisateurs.suppression.definitivement}
          </button>
        </div>
      </div>
    </div>
  )
}
