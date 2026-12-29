"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import axios from "axios"
import { ArrowRight, Eye, EyeOff, AlertCircle } from "lucide-react"
import { Label } from "@/components/ui/label"
import { AuthIllustration } from "@/components/auth/AuthIllustration"
import { LanguageSwitcher } from "@/components/LanguageSwitcher"
import { useI18n } from "@/lib/i18n/I18nProvider"

export default function LoginPage() {
  const router = useRouter()
  const { t } = useI18n()
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search)
      if (params.get("view") === "resetPassword") {
        const email = params.get("email") || ""
        const code = params.get("code") || ""
        router.replace(`/reset-password?email=${encodeURIComponent(email)}&code=${encodeURIComponent(code)}`)
      }
    }
  }, [router])

  const defaultBaseURL =
    process.env.NODE_ENV === "production"
      ? "https://gestion-patients-backend.onrender.com/api"
      : "http://localhost:8000/api"

  const baseURL = process.env.NEXT_PUBLIC_API_URL || defaultBaseURL


  async function handleLoginSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      const { data } = await axios.post(`${baseURL}/auth/token/`, {
        username,
        password,
      })
      window.localStorage.setItem("access_token", data.access)
      window.localStorage.setItem("refresh_token", data.refresh)

      // Redirection automatique vers le tableau de bord dynamique selon le rôle
      router.push("/dashboard")
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        if (!err.response) {
          setError(t.auth.erreurReseau)
        } else if (err.response.status === 401) {
          setError(t.auth.erreurIdentifiants)
        } else {
          setError(err.response.data?.detail || t.auth.erreurGenerique)
        }
      } else {
        setError(t.auth.erreurGenerique)
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="relative h-screen w-full bg-white overflow-y-auto lg:overflow-hidden font-sans">
      <div className="absolute top-4 right-4 z-20">
        <LanguageSwitcher compact />
      </div>
      <div className="flex min-h-full w-full flex-col lg:flex-row items-center">
        
        {/* Colonne gauche (formulaire centré verticalement) */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center px-4 py-10 sm:px-6 lg:px-8 max-w-md mx-auto">
          
          {/* Titre « Bon retour ! » avec « retour » en --accent */}
          <h1 className="text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight text-center text-[var(--background-dark)] leading-tight">
            {t.auth.titreConnexionPrefix}{" "}
            <span className="text-[var(--accent)]">{t.auth.titreConnexionAccent}</span> !
          </h1>

          {/* Sous-titre centré, gris */}
          <p className="mt-1.5 text-xs sm:text-sm text-center text-[var(--text-muted)]">
            {t.auth.sousTitreConnexion}
          </p>

          {/* Message d'erreur */}
          {error && (
            <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-2.5 text-xs text-red-600">
              <AlertCircle className="size-4 shrink-0 mt-0.5 text-red-600" />
              <span className="leading-tight">{error}</span>
            </div>
          )}

          {/* Formulaire de connexion */}
          <form onSubmit={handleLoginSubmit} className="mt-4 sm:mt-5 flex flex-col gap-3">
            
            {/* Champ « Nom d'utilisateur » : pleine largeur, rounded-full, bordure fine grise */}
            <div className="flex flex-col gap-1">
              <Label htmlFor="username" className="text-xs font-semibold text-[var(--background-dark)] ml-2">
                {t.auth.nomUtilisateur}
              </Label>
              <input
                id="username"
                name="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder={t.auth.placeholderUtilisateur}
                required
                autoComplete="username"
                className="w-full h-10 sm:h-11 rounded-full bg-[var(--surface)] border border-[#CBD5E1] px-4 sm:px-5 text-sm text-[var(--background-dark)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent transition-all"
              />
            </div>

            {/* Champ « Mot de passe » : même style, avec icône œil à droite pour afficher/masquer (aria-label) */}
            <div className="flex flex-col gap-1">
              <Label htmlFor="password" className="text-xs font-semibold text-[var(--background-dark)] ml-2">
                {t.auth.motDePasse}
              </Label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={t.auth.placeholderMotDePasse}
                  required
                  autoComplete="current-password"
                  className="w-full h-10 sm:h-11 rounded-full bg-[var(--surface)] border border-[#CBD5E1] pl-4 sm:pl-5 pr-11 text-sm text-[var(--background-dark)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--background-dark)] transition-colors cursor-pointer"
                >
                  {showPassword ? <EyeOff className="size-4.5" /> : <Eye className="size-4.5" />}
                </button>
              </div>

              {/* Lien « Mot de passe oublié ? » aligné à droite sous le champ mot de passe */}
              <div className="flex justify-end mt-0.5">
                <Link
                  href="/forgot-password"
                  className="text-xs text-[var(--accent)] hover:underline font-medium transition-colors"
                >
                  {t.auth.motDePasseOublie}
                </Link>
              </div>
            </div>

            {/* Bouton « Se connecter » : pleine largeur, rounded-full, fond --primary, texte blanc, flèche à droite */}
            <button
              type="submit"
              disabled={loading}
              id="btn-login-submit"
              className="w-full h-10 sm:h-11 rounded-full bg-[var(--primary)] hover:opacity-95 active:scale-[0.99] text-[var(--text-light)] font-bold text-sm tracking-wide shadow-md shadow-[#3B38E0]/20 transition-all flex items-center justify-center gap-2 cursor-pointer mt-1 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span>{loading ? t.auth.connexionEnCours : t.auth.seConnecter}</span>
              {!loading && <ArrowRight className="size-4" />}
            </button>
          </form>

        </div>

        {/* Colonne droite (masquée sur tablette et mobile : hidden lg:flex) */}
        <div className="relative hidden lg:block lg:w-1/2 self-stretch">
          <AuthIllustration />
        </div>

      </div>

      {/* Crédit exigé par la licence gratuite Vecteezy pour l'illustration de droite */}
      <a
        href="https://www.vecteezy.com/vector-art/2805088-patient-waiting-for-visit-doctor-illustration-concept"
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-2 left-3 hidden text-[10px] text-slate-400 hover:underline lg:block"
      >
        Illustration : Vecteezy.com
      </a>
    </main>
  )
}