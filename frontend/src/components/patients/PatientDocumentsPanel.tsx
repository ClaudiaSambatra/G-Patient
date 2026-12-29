"use client"

import { useRef, useState } from "react"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { Download, FileUp, LoaderCircle, Paperclip } from "lucide-react"
import { apiClient } from "@/lib/api-client"
import { Button } from "@/components/ui/button"
import { DocumentMedical } from "./types"

interface PatientDocumentsPanelProps {
  patientId: number
}

export function PatientDocumentsPanel({ patientId }: PatientDocumentsPanelProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const queryClient = useQueryClient()
  const [nom, setNom] = useState("")
  const [typeDocument, setTypeDocument] = useState("")
  const [erreur, setErreur] = useState("")

  const documentsQuery = useQuery({
    queryKey: ["documents-patient", patientId],
    queryFn: async () => {
      const { data } = await apiClient.get<{ results: DocumentMedical[] } | DocumentMedical[]>(
        `/patients/documents/?patient=${patientId}`,
      )
      return Array.isArray(data) ? data : data.results
    },
  })

  const uploadMutation = useMutation({
    mutationFn: async (fichier: File) => {
      const formData = new FormData()
      formData.append("patient", String(patientId))
      formData.append("nom", nom.trim() || fichier.name)
      formData.append("type_document", typeDocument.trim())
      formData.append("fichier", fichier)
      await apiClient.post("/patients/documents/", formData)
    },
    onSuccess: async () => {
      setNom("")
      setTypeDocument("")
      if (inputRef.current) inputRef.current.value = ""
      await queryClient.invalidateQueries({ queryKey: ["documents-patient", patientId] })
      await queryClient.invalidateQueries({ queryKey: ["patients"] })
    },
    onError: () => setErreur("Le document n'a pas pu être envoyé. Vérifiez le fichier et réessayez."),
  })

  async function telecharger(document: DocumentMedical) {
    setErreur("")
    try {
      // Le fichier est récupéré par l'API avec le jeton JWT, jamais via un lien média public.
      const { data } = await apiClient.get(`/patients/documents/${document.id}/telecharger/`, {
        responseType: "blob",
      })
      const url = URL.createObjectURL(data)
      const lien = window.document.createElement("a")
      lien.href = url
      lien.download = document.nom || "document-medical"
      lien.click()
      window.setTimeout(() => URL.revokeObjectURL(url), 1000)
    } catch {
      setErreur("Le téléchargement du document a échoué.")
    }
  }

  return (
    <section className="rounded-xl border border-border p-4 sm:p-5" aria-labelledby="documents-patient-title">
      <div className="mb-4 flex items-center gap-2">
        <Paperclip className="size-4 text-primary" />
        <h4 id="documents-patient-title" className="font-semibold">Documents médicaux</h4>
      </div>

      <form
        className="grid gap-2 sm:grid-cols-[1fr_1fr_auto]"
        onSubmit={(event) => {
          event.preventDefault()
          const fichier = inputRef.current?.files?.[0]
          setErreur("")
          if (!fichier) {
            setErreur("Choisissez un fichier à déposer.")
            return
          }
          uploadMutation.mutate(fichier)
        }}
      >
        <input
          value={nom}
          onChange={(event) => setNom(event.target.value)}
          aria-label="Nom du document"
          placeholder="Nom du document (facultatif)"
          className="h-9 min-w-0 rounded-md border border-input bg-background px-3 text-sm"
        />
        <input
          value={typeDocument}
          onChange={(event) => setTypeDocument(event.target.value)}
          aria-label="Type de document"
          placeholder="Type (analyse, imagerie...)"
          className="h-9 min-w-0 rounded-md border border-input bg-background px-3 text-sm"
        />
        <input ref={inputRef} type="file" required className="min-w-0 text-xs file:mr-2 file:rounded-md file:border-0 file:bg-muted file:px-2 file:py-2" />
        <Button type="submit" disabled={uploadMutation.isPending} className="sm:col-span-3 sm:justify-self-end">
          {uploadMutation.isPending ? <LoaderCircle className="mr-2 size-4 animate-spin" /> : <FileUp className="mr-2 size-4" />}
          Déposer le document
        </Button>
      </form>

      {erreur && <p role="alert" className="mt-2 text-sm text-destructive">{erreur}</p>}

      <div className="mt-4 divide-y divide-border">
        {documentsQuery.isLoading ? (
          <p className="py-3 text-sm text-muted-foreground">Chargement des documents…</p>
        ) : documentsQuery.isError ? (
          <p className="py-3 text-sm text-destructive">Impossible de charger les documents médicaux.</p>
        ) : documentsQuery.data?.length ? (
          documentsQuery.data.map((document) => (
            <div key={document.id} className="flex items-center justify-between gap-3 py-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{document.nom}</p>
                <p className="text-xs text-muted-foreground">
                  {[document.type_document, new Date(document.date_depot).toLocaleDateString("fr-FR")].filter(Boolean).join(" · ")}
                </p>
              </div>
              <Button type="button" variant="outline" size="sm" onClick={() => void telecharger(document)}>
                <Download className="mr-1.5 size-4" /> Télécharger
              </Button>
            </div>
          ))
        ) : (
          <p className="py-3 text-sm text-muted-foreground">Aucun document déposé pour ce patient.</p>
        )}
      </div>
    </section>
  )
}
