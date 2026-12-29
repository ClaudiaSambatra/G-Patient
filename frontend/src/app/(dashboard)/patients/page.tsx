"use client"

import { useState, Suspense } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { useQuery } from "@tanstack/react-query"
import { apiClient } from "@/lib/api-client"
import { CurrentUser } from "@/components/sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Users, UserPlus, CheckCircle2, AlertCircle } from "lucide-react"

import { Patient, PatientListResponse } from "@/components/patients/types"
import { PatientsTable } from "@/components/patients/PatientsTable"
import { PatientFilters, MedecinOption } from "@/components/patients/PatientFilters"
import { PatientFormModal } from "@/components/patients/PatientFormModal"
import { PatientDetailModal } from "@/components/patients/PatientDetailModal"
import { PatientDeleteModal } from "@/components/patients/PatientDeleteModal"
import { usePatientMutations } from "@/components/patients/usePatientMutations"
import { useI18n } from "@/lib/i18n/I18nProvider"

export default function PatientsPage() {
  // useSearchParams impose une frontière Suspense (sinon le build Next échoue)
  return (
    <Suspense>
      <PatientsContent />
    </Suspense>
  )
}

function PatientsContent() {
  const router = useRouter()
  const { t } = useI18n()
  // Dossier ouvert directement depuis un tableau de bord : /patients?dossier=<id>
  const dossierId = Number(useSearchParams().get("dossier")) || null
  const [search, setSearch] = useState("")
  const [pathologie, setPathologie] = useState("")
  const [medecinId, setMedecinId] = useState("")
  const [sexe, setSexe] = useState("")
  const [groupeSanguin, setGroupeSanguin] = useState("")
  const [dateDebut, setDateDebut] = useState("")
  const [dateFin, setDateFin] = useState("")
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false)
  const [page, setPage] = useState(1)

  const [notification, setNotification] = useState<{ type: "success" | "error"; message: string } | null>(null)
  function showNotification(type: "success" | "error", message: string) {
    setNotification({ type, message })
    setTimeout(() => {
      setNotification((curr) => (curr?.message === message ? null : curr))
    }, 4500)
  }

  const {
    isCreateOpen,
    setIsCreateOpen,
    viewingPatient,
    setViewingPatient,
    editingPatient,
    setEditingPatient,
    deletingPatient,
    setDeletingPatient,
    form,
    setForm,
    editForm,
    setEditForm,
    createPatient,
    updatePatient,
    deletePatient,
    handleEditInit,
  } = usePatientMutations(showNotification)

  const { data: currentUser } = useQuery<CurrentUser>({
    queryKey: ["me"],
    queryFn: async () => {
      const { data } = await apiClient.get<CurrentUser>("/accounts/me/")
      return data
    },
    retry: false,
  })

  const { data: medecinsData = [] } = useQuery<MedecinOption[]>({
    queryKey: ["medecins"],
    queryFn: async () => {
      const { data } = await apiClient.get<{ results: MedecinOption[] } | MedecinOption[]>("/medecins/")
      return Array.isArray(data) ? data : data.results || []
    },
    retry: false,
  })

  const { data, isLoading, isError } = useQuery({
    queryKey: ["patients", search, pathologie, medecinId, sexe, groupeSanguin, dateDebut, dateFin, page],
    queryFn: async () => {
      const params = new URLSearchParams()
      if (search) params.append("search", search)
      if (pathologie) params.append("pathologie", pathologie)
      if (medecinId) params.append("medecin", medecinId)
      if (sexe) params.append("sexe", sexe)
      if (groupeSanguin) params.append("groupe_sanguin", groupeSanguin)
      if (dateDebut) params.append("date_debut", dateDebut)
      if (dateFin) params.append("date_fin", dateFin)
      params.append("page", page.toString())
      const { data } = await apiClient.get<PatientListResponse>(`/patients/?${params.toString()}`)
      return data
    },
    retry: false,
  })

  const { data: patientDuDossier } = useQuery({
    queryKey: ["patient", dossierId],
    queryFn: async () => (await apiClient.get<Patient>(`/patients/${dossierId}/`)).data,
    enabled: dossierId !== null,
  })
  const patientAffiche = viewingPatient ?? (dossierId !== null ? patientDuDossier ?? null : null)

  const { data: consultationsData, isLoading: isLoadingConsultations } = useQuery({
    queryKey: ["consultations", patientAffiche?.id],
    queryFn: async () => {
      if (!patientAffiche) return null
      const { data } = await apiClient.get(`/consultations/?patient=${patientAffiche.id}`)
      return data.results || data
    },
    enabled: !!patientAffiche,
  })

  const isAdmin = currentUser?.role === "ADMIN" || currentUser?.is_superuser

  if (isError) {
    return (
      <div className="min-h-screen bg-slate-50/60 dark:bg-background">
        <main className="mx-auto max-w-md p-8 text-center mt-20">
          <Card>
            <CardContent className="pt-6">
              <p className="mb-4 text-sm text-destructive font-medium">Session expirée ou non authentifiée.</p>
              <Button onClick={() => router.push("/login")} className="w-full">
                Se connecter
              </Button>
            </CardContent>
          </Card>
        </main>
      </div>
    )
  }

  return (
    <div className="flex-1 flex flex-col">
      {/* Notification flash */}
      {notification && (
        <div
          className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-xl px-4 py-3 shadow-xl backdrop-blur-md transition-all animate-in fade-in slide-in-from-bottom-5 ${
            notification.type === "success"
              ? "border border-emerald-500/30 bg-emerald-500/90 text-white"
              : "border border-red-500/30 bg-destructive text-white"
          }`}
        >
          {notification.type === "success" ? (
            <CheckCircle2 className="size-5 shrink-0" />
          ) : (
            <AlertCircle className="size-5 shrink-0" />
          )}
          <span className="text-sm font-medium">{notification.message}</span>
        </div>
      )}

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl flex items-center gap-2.5">
              <Users className="size-7 text-primary" />
              {t.patients.titre}
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              {t.patients.sousTitre}
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setIsCreateOpen(true)}
              className="flex items-center gap-2 rounded-xl bg-primary hover:bg-primary/90 px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-all active:scale-[0.99] cursor-pointer"
            >
              <UserPlus className="size-4.5" />
              <span>{t.patients.nouveau}</span>
            </button>
          </div>
        </div>

        {/* Barre de recherche et filtres multicritères (Module 14) */}
        <PatientFilters
          search={search}
          setSearch={setSearch}
          pathologie={pathologie}
          setPathologie={setPathologie}
          medecinId={medecinId}
          setMedecinId={setMedecinId}
          sexe={sexe}
          setSexe={setSexe}
          groupeSanguin={groupeSanguin}
          setGroupeSanguin={setGroupeSanguin}
          dateDebut={dateDebut}
          setDateDebut={setDateDebut}
          dateFin={dateFin}
          setDateFin={setDateFin}
          medecins={medecinsData}
          showAdvanced={showAdvancedFilters}
          setShowAdvanced={setShowAdvancedFilters}
          onResetPage={() => setPage(1)}
          onResetAll={() => {
            setSearch("")
            setPathologie("")
            setMedecinId("")
            setSexe("")
            setGroupeSanguin("")
            setDateDebut("")
            setDateFin("")
            setPage(1)
          }}
        />

        {/* Tableau Répertoire */}
        <PatientsTable
          data={data}
          isLoading={isLoading}
          isAdmin={Boolean(isAdmin)}
          page={page}
          setPage={setPage}
          onViewPatient={setViewingPatient}
          onEditPatient={handleEditInit}
          onDeletePatient={setDeletingPatient}
        />
      </main>

      {/* Modal 1 : Création Patient */}
      <PatientFormModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onSubmit={() => createPatient.mutate()}
        isPending={createPatient.isPending}
        form={form}
        setForm={setForm}
      />

      {/* Modal 2 : Modification Patient */}
      <PatientFormModal
        isOpen={Boolean(editingPatient)}
        isEditing
        onClose={() => setEditingPatient(null)}
        onSubmit={() => updatePatient.mutate()}
        isPending={updatePatient.isPending}
        form={editForm}
        setForm={setEditForm}
      />

      {/* Modal 3 : Voir Détails */}
      <PatientDetailModal
        patient={patientAffiche}
        onClose={() => {
          setViewingPatient(null)
          if (dossierId !== null) router.replace("/patients")
        }}
        consultationsData={consultationsData}
        isLoadingConsultations={isLoadingConsultations}
      />

      {/* Modal 4 : Confirmation Suppression */}
      <PatientDeleteModal
        patient={deletingPatient}
        onClose={() => setDeletingPatient(null)}
        onConfirm={() => deletePatient.mutate()}
        isPending={deletePatient.isPending}
      />
    </div>
  )
}
