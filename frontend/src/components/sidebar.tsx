"use client"

import Link from "next/link"
import { useEffect } from "react"
import { usePathname, useRouter } from "next/navigation"
import { useQuery } from "@tanstack/react-query"
import { apiClient } from "@/lib/api-client"
import { Video } from "lucide-react"
import { useI18n } from "@/lib/i18n/I18nProvider"
import { Langue } from "@/lib/i18n/dictionaries"
import { LanguageSwitcher } from "@/components/LanguageSwitcher"
import {
  SquaresFour,
  Users,
  CalendarDots,
  CalendarCheck,
  ClipboardText,
  Pill,
  Flask,
  CreditCard,
  Package,
  UserGear,
  ShieldCheck,
  SignOut,
  Stethoscope,
  UserCheck,
  ListMagnifyingGlass,
} from "@phosphor-icons/react"

export interface CurrentUser {
  id: number
  username: string
  email: string
  first_name: string
  last_name: string
  full_name: string
  role: "ADMIN" | "MEDECIN" | "SECRETAIRE" | "PATIENT"
  role_display: string
  langue?: Langue
  telephone: string
  photo: string | null
  is_superuser: boolean
  is_active: boolean
  medecin_id?: number
  absent_aujourdhui?: boolean
}

export function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const { setLangue, t } = useI18n()

  const { data: user } = useQuery<CurrentUser>({
    queryKey: ["me"],
    queryFn: async () => {
      const { data } = await apiClient.get<CurrentUser>("/accounts/me/")
      return data
    },
    retry: false,
  })

  useEffect(() => {
    if (typeof window === "undefined" || !user?.langue) return
    if (!window.localStorage.getItem("app_langue")) {
      setLangue(user.langue, { synchroniserBackend: false })
    }
  }, [user?.langue, setLangue])

  function handleLogout() {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem("access_token")
      window.localStorage.removeItem("refresh_token")
    }
    router.push("/login")
  }

  const isAdmin = user?.role === "ADMIN" || user?.is_superuser
  const gereLeStock = isAdmin || user?.role === "SECRETAIRE"

  // Badge « à commander » : médicaments actifs à ou sous leur seuil d'alerte (rafraîchi chaque minute
  // et après chaque réception, inventaire ou encaissement, qui invalident les requêtes « stocks »)
  const { data: nbAlertesStock = 0 } = useQuery({
    queryKey: ["stocks", "alertes-compteur"],
    queryFn: async () => {
      const { data } = await apiClient.get<{ count: number }>("/stocks/medicaments/?alerte=1&actif=1&page_size=1")
      return data.count
    },
    enabled: Boolean(gereLeStock),
    refetchInterval: 60_000,
  })

  // Badge du planning : rendez-vous à venir dont le médecin est absent ou hors horaires
  const { data: nbRdvAReaffecter = 0 } = useQuery({
    queryKey: ["planning-a-reaffecter", "compteur"],
    queryFn: async () => (await apiClient.get<unknown[]>("/planning/rdv-a-reaffecter/")).data.length,
    enabled: Boolean(gereLeStock),
    refetchInterval: 60_000,
  })

  return (
    <aside className="w-64 h-full border-r border-border/60 bg-background/85 backdrop-blur-md transition-all flex flex-col">
      <div className="flex h-16 shrink-0 items-center px-6 border-b border-border/60">
        <Link
          href="/dashboard"
          className="flex items-center gap-2.5"
          id="nav-brand-logo"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/ej-icon.png" alt="EJ Logiciel" className="size-9 shrink-0 rounded-md" />
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold text-foreground">{t.nav.appNom}</span>
            <span className="text-[11px] text-muted-foreground">EJ Logiciel</span>
          </div>
        </Link>
      </div>

      <nav className="flex-1 overflow-y-auto py-6 px-4 flex flex-col gap-2">
        <Link
          href="/dashboard"
          id="nav-link-dashboard"
          className={`flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-all ${
            pathname === "/dashboard"
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          }`}
        >
          <SquaresFour size={20} weight="duotone" />
          {t.nav.tableauBord}
        </Link>

        <Link
          href="/patients"
          id="nav-link-patients"
          className={`flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-all ${
            pathname === "/patients"
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          }`}
        >
          <Users size={20} weight="duotone" />
          {t.nav.patients}
        </Link>

        <Link
          href="/rendezvous"
          id="nav-link-rendezvous"
          className={`flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-all ${
            pathname === "/rendezvous"
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          }`}
        >
          <CalendarDots size={20} weight="duotone" />
          {t.nav.rendezVous}
        </Link>

        <Link
          href="/teleconsultations"
          id="nav-link-teleconsultations"
          className={`flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-all ${
            pathname === "/teleconsultations"
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          }`}
        >
          <Video className="size-5 shrink-0" />
          {t.nav.teleconsultations}
        </Link>

        <Link
          href="/planning"
          id="nav-link-planning"
          className={`flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-all ${
            pathname === "/planning"
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          }`}
        >
          <CalendarCheck size={20} weight="duotone" />
          {t.nav.planning}
          {gereLeStock && nbRdvAReaffecter > 0 && (
            <span
              title={`${nbRdvAReaffecter} rendez-vous à réaffecter`}
              className="ml-auto rounded-full bg-amber-500 px-1.5 py-0.5 text-[10px] font-bold leading-none text-white"
            >
              {nbRdvAReaffecter}
            </span>
          )}
        </Link>

        <Link
          href="/consultations"
          id="nav-link-consultations"
          className={`flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-all ${
            pathname === "/consultations"
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          }`}
        >
          <ClipboardText size={20} weight="duotone" />
          {t.nav.consultations}
        </Link>

        <Link
          href="/ordonnances"
          id="nav-link-ordonnances"
          className={`flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-all ${
            pathname === "/ordonnances"
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          }`}
        >
          <Pill size={20} weight="duotone" />
          {t.nav.ordonnances}
        </Link>

        <Link
          href="/examens"
          id="nav-link-examens"
          className={`flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-all ${
            pathname === "/examens"
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          }`}
        >
          <Flask size={20} weight="duotone" />
          {t.nav.examens}
        </Link>

        <Link
          href="/factures"
          id="nav-link-factures"
          className={`flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-all ${
            pathname === "/factures"
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          }`}
        >
          <CreditCard size={20} weight="duotone" />
          {t.nav.facturation}
        </Link>

        <Link
          href="/stocks"
          id="nav-link-stocks"
          className={`flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-all ${
            pathname === "/stocks"
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          }`}
        >
          <Package size={20} weight="duotone" />
          {t.nav.stocks}
          {gereLeStock && nbAlertesStock > 0 && (
            <span
              title={`${nbAlertesStock} médicament(s) à commander`}
              className="ml-auto rounded-full bg-amber-500 px-1.5 py-0.5 text-[10px] font-bold leading-none text-white"
            >
              {nbAlertesStock}
            </span>
          )}
        </Link>

        {isAdmin && (
          <Link
            href="/utilisateurs"
            id="nav-link-utilisateurs"
            className={`flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-all ${
              pathname === "/utilisateurs"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            }`}
          >
            <UserGear size={20} weight="duotone" />
            <span className="flex-1">{t.nav.utilisateurs}</span>
            <span
              className={`rounded-md px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider ${
                pathname === "/utilisateurs"
                  ? "bg-white/20 text-white"
                  : "bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary-foreground"
              }`}
            >
              Admin
            </span>
          </Link>
        )}

        {isAdmin && (
          <Link
            href="/journal-audit"
            id="nav-link-journal-audit"
            className={`flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-all ${
              pathname === "/journal-audit"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            }`}
          >
            <ListMagnifyingGlass size={20} weight="duotone" />
            <span className="flex-1">{t.nav.journalAudit}</span>
            <span
              className={`rounded-md px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider ${
                pathname === "/journal-audit"
                  ? "bg-white/20 text-white"
                  : "bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary-foreground"
              }`}
            >
              Admin
            </span>
          </Link>
        )}
      </nav>

      <div className="p-4 border-t border-border/60 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-medium text-muted-foreground">{t.commun.langue}</span>
          <LanguageSwitcher compact />
        </div>
        {user && (
          <Link
            href="/profil"
            className="flex items-center gap-3 mb-4 px-2 py-1.5 rounded-lg hover:bg-muted/70 transition-colors group cursor-pointer"
            id="nav-user-badge"
            title={t.nav.monProfil}
          >
            {user.photo ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={user.photo}
                alt={user.full_name || user.username}
                className="size-9 shrink-0 rounded-full object-cover shadow-xs border border-border group-hover:ring-2 group-hover:ring-primary/40 transition-all"
              />
            ) : (
              <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[var(--background-dark)] text-xs font-semibold text-white">
                {(user.first_name?.[0] || user.username[0] || "U").toUpperCase()}
                {(user.last_name?.[0] || "").toUpperCase()}
              </div>
            )}
            <div className="flex flex-col text-left overflow-hidden flex-1">
              <span className="text-xs font-semibold text-foreground leading-tight truncate w-full group-hover:text-primary transition-colors">
                {user.full_name || user.username}
              </span>
              <span className="flex items-center gap-1 text-[10px] leading-tight font-medium text-muted-foreground mt-0.5">
                {user.role === "ADMIN" && (
                  <span className="text-primary dark:text-primary/80 flex items-center gap-0.5">
                    <ShieldCheck size={14} weight="duotone" /> {t.nav.roles.ADMIN}
                  </span>
                )}
                {user.role === "MEDECIN" && (
                  <span className="text-emerald-600 dark:text-emerald-400 flex items-center gap-0.5">
                    <Stethoscope size={14} weight="duotone" /> {t.nav.roles.MEDECIN}
                  </span>
                )}
                {user.role === "SECRETAIRE" && (
                  <span className="text-amber-600 dark:text-amber-400 flex items-center gap-0.5">
                    <UserCheck size={14} weight="duotone" /> {t.nav.roles.SECRETAIRE}
                  </span>
                )}
                {user.role === "PATIENT" && <span>{t.nav.roles.PATIENT}</span>}
              </span>
            </div>
          </Link>
        )}

        <button
          onClick={handleLogout}
          id="nav-btn-logout"
          title={t.nav.deconnexion}
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-border/80 bg-background px-3 py-2 text-sm font-medium text-muted-foreground shadow-xs transition-colors hover:border-destructive/40 hover:bg-destructive/10 hover:text-destructive"
        >
          <SignOut size={18} weight="duotone" />
          <span>{t.nav.deconnexion}</span>
        </button>
      </div>
    </aside>
  )
}
