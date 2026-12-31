export type Langue = "fr" | "mg" | "en"

export const LANGUES_DISPONIBLES: Array<{ code: Langue; label: string; court: string }> = [
  { code: "fr", label: "Français", court: "FR" },
  { code: "mg", label: "Malagasy", court: "MG" },
  { code: "en", label: "English", court: "EN" },
]

export interface DictionnaireI18n {
  commun: {
    langue: string
    rechercher: string
    reinitialiser: string
    filtresAvances: string
    ajouter: string
    modifier: string
    supprimer: string
    annuler: string
    enregistrer: string
    fermer: string
    actions: string
    chargement: string
    precedent: string
    suivant: string
    exporterPdf: string
    copier: string
    copie: string
    envoyer: string
    statut: string
    date: string
    heure: string
    patient: string
    medecin: string
    tous: string
    aucunResultat: string
  }
  nav: {
    appNom: string
    tableauBord: string
    patients: string
    rendezVous: string
    teleconsultations: string
    planning: string
    consultations: string
    ordonnances: string
    examens: string
    facturation: string
    stocks: string
    utilisateurs: string
    journalAudit: string
    deconnexion: string
    monProfil: string
    roles: {
      ADMIN: string
      MEDECIN: string
      SECRETAIRE: string
      PATIENT: string
    }
  }
  auth: {
    titreConnexionPrefix: string
    titreConnexionAccent: string
    sousTitreConnexion: string
    nomUtilisateur: string
    placeholderUtilisateur: string
    motDePasse: string
    placeholderMotDePasse: string
    motDePasseOublie: string
    seConnecter: string
    connexionEnCours: string
    erreurReseau: string
    erreurIdentifiants: string
    erreurGenerique: string
  }
  profil: {
    titre: string
    sousTitre: string
    chargement: string
    erreurChargement: string
    carteLangueTitre: string
    carteLangueDesc: string
    langueEnregistree: string
  }
  patients: {
    titre: string
    sousTitre: string
    nouveau: string
    placeholderRecherche: string
    pathologie: string
    medecinTraitant: string
    sexe: string
    groupeSanguin: string
    periodeDu: string
    periodeAu: string
    dossierMedical: string
  }
  rendezVous: {
    titre: string
    sousTitre: string
    nouveau: string
    rappels24h: string
    envoiEnCours: string
    liste: string
    calendrier: string
    rappel: string
    rappele: string
    teleconsultation: string
    cabinet: string
  }
  teleconsultations: {
    titre: string
    sousTitre: string
    nouvelleSeance: string
    rejoindreSalle: string
    demarrer: string
    terminer: string
    annuler: string
    copierLienPatient: string
    lienCopie: string
    envoyerInvitation: string
    ouvrirOnglet: string
    quitterSalle: string
    notesSeance: string
    enregistrerNotes: string
    aucuneSeance: string
    statuts: {
      PLANIFIEE: string
      EN_COURS: string
      TERMINEE: string
      ANNULEE: string
    }
    publicTitre: string
    publicSousTitre: string
    publicRejoindreBouton: string
    publicInvalide: string
    publicTerminee: string
    selectionnerRdv: string
    aucunRdvEligible: string
    chargement: string
    erreurChargement: string
    erreurCreation: string
    creationReussie: string
    demarrageErreur: string
    finErreur: string
    annulationConfirmee: string
    notesEnregistrees: string
    patient: string
    medecin: string
    date: string
    enAttenteActivation: string
    actualiser: string
    videoError: string
  }
  dashboard: {
    chargement: string
    salutation: string
    titreAdmin: string
    roleMedecin: string
    actualiser: string
    actualiserTitle: string
    presenceConfirmee: string
    presenceErreur: string
    secretaire: {
      patients: string
      nouveauxPatients: string
      rdvJour: string
      salleAttente: string
      rdvConfirmer: string
      consultationsJour: string
      facturesEmises: string
      encaisseJour: string
    }
    medecin: {
      rdvJour: string
      enAttente: string
      consultesJour: string
      totalActes: string
      suivisRecommandes: string
      suivisAVenir: string
    }
    admin: {
      patients: string
      consultations: string
      recettes: string
      resteRecouvrer: string
      tauxRecouvrement: string
      totalRdv: string
      facturesImpayees: string
      medecinsPresents: string
    }
  }
  stocks: {
    titre: string
    sousTitre: string
    nouveauMedicament: string
    recherchePlaceholder: string
    commander: string
    actif: string
    modifie: string
    ajoute: string
    erreurEnregistrer: string
    entreeEnregistree: string
    inventaireEnregistre: string
    erreurMouvement: string
    medicament: string
    prixUnitaire: string
    enStock: string
    seuil: string
    actions: string
    chargement: string
    aucunMedicament: string
    desactive: string
    rupture: string
    aCommander: string
    reception: string
    ajustement: string
    historique: string
    nouveau: string
    modifierMedicament: string
    nom: string
    placeholderNom: string
    dosage: string
    placeholderDosage: string
    forme: string
    unite: string
    placeholderUnite: string
    seuilAlerte: string
    stockInitial: string
    proposeMedecins: string
    stockExplainer: string
    annuler: string
    enregistrer: string
    enregistrerEnCours: string
    receptionTitre: string
    inventaireTitre: string
    quantiteRecue: string
    quantiteComptee: string
    motif: string
    motifLivraison: string
    motifInventaire: string
    valider: string
    historiqueTitre: string
    aucunMouvement: string
    date: string
    type: string
    variation: string
    stock: string
    motifAuteur: string
    par: string
    entree: string
    sortie: string
  }
  consultations: {
    titre: string
    dossiers: string
    sousTitre: string
    recherchePlaceholder: string
    du: string
    au: string
    reinitialiserFiltres: string
    registre: string
    page: string
    sur: string
    resultat: string
    resultats: string
    chargement: string
    patienter: string
    aucune: string
    aucunResultat: string
    aucunResultatDescription: string
    effacerFiltres: string
    dateHeure: string
    patient: string
    medecin: string
    motifDiagnostic: string
    indicateurs: string
    paiement: string
    action: string
    sansContact: string
    motifNonPrecise: string
    diagnostic: string
    enAttente: string
    constantes: string
    sansConstantes: string
    suiviPrevu: string
    paye: string
    impaye: string
    gratuit: string
    consulter: string
    consultation: string
    consultations: string
    precedent: string
    suivant: string
    suiviGratuit: string
    ans: string
    neLe: string
    modifierConsultation: string
    fermerDossier: string
    modificationReglementee: string
    motifConsultation: string
    diagnosticLabel: string
    observationsCliniques: string
    compteRenduMedical: string
  }
  facturation: {
    titre: string
    sousTitre: string
    nouvelleFacture: string
    factureEnregistree: string
    erreurCreation: string
    factureEncaissee: string
    erreurEncaissement: string
    rendezVousConfirme: string
    recherchePlaceholder: string
    type: string
    tousTypes: string
    consultation: string
    medicaments: string
    statut: string
    tousStatuts: string
    impayee: string
    payee: string
    annulee: string
    registre: string
    chargement: string
    aucune: string
    modifierFiltres: string
    referenceDate: string
    patient: string
    designation: string
    montant: string
    action: string
    encaisser: string
    recu: string
    patientSelectionner: string
    attacherRdv: string
    liaisonAutomatique: string
    rdvConfirmePaiement: string
    typePrestation: string
    consultationMedicale: string
    designationConsultationDefaut: string
    designationMotif: string
    placeholderDesignation: string
    montantTotal: string
    tarifStandard: string
    annulerAction: string
    creation: string
    creerFacture: string
  }
  audit: {
    accesRestreint: string
    reserveAdmin: string
    retourPatients: string
    rubrique: string
    entrees: string
    description: string
    actualiser: string
    recherchePlaceholder: string
    du: string
    au: string
    echecsSeulement: string
    filtres: {
      tous: string
      CONNEXION: string
      ECHEC_CONNEXION: string
      MOT_DE_PASSE: string
      CONSULTATION: string
      CREATION: string
      MODIFICATION: string
      SUPPRESSION: string
    }
    actions: {
      CONNEXION: string
      ECHEC_CONNEXION: string
      MOT_DE_PASSE: string
      CONSULTATION: string
      CREATION: string
      MODIFICATION: string
      SUPPRESSION: string
    }
    colUtilisateur: string
    colAction: string
    colRessource: string
    colResultat: string
    colIp: string
    chargement: string
    erreur: string
    aucune: string
    modifierCriteres: string
    anonyme: string
    reussie: string
    refusee: string
    page: string
  }
  planning: {
    sousTitre: string
    medecin: string
    absentAujourdhui: string
    lectureSeule: string
    aucunMedecin: string
    chargement: string
    jours: string[]
    du: string
    auInclus: string
    le: string
    de: string
    a: string
    lendemain: string
    motifFacultatif: string
    type: string
    supprimer: string
    typesAbsence: {
      CONGE: string
      FORMATION: string
      MALADIE: string
      AUTRE: string
    }
    horaires: {
      titre: string
      aucunePlage: string
      seulementPlages: string
      pasDeConsultation: string
      jour: string
      ajouter: string
      ajoutee: string
      erreurAjout: string
      erreurSuppression: string
    }
    absences: {
      titre: string
      aucune: string
      rdvConcernes: string
      supprimer: string
      placeholderMotif: string
      declarer: string
      enregistree: string
      enregistreeRdv: string
      erreurAjout: string
      erreurSuppression: string
    }
    gardes: {
      titre: string
      description: string
      aucune: string
      supprimer: string
      placeholderMotif: string
      ajouter: string
      enregistree: string
      erreurAjout: string
      erreurSuppression: string
      enCours: string
    }
    reaffectation: {
      titre: string
      description: string
      aucun: string
      colMedecinPrevu: string
      colRemplacement: string
      choisir: string
      aucunDisponible: string
      reaffecter: string
      ouDecaler: string
      confie: string
      erreur: string
    }
  }
  utilisateurs: {
    reserveAdmin: string
    titre: string
    comptes: string
    sousTitre: string
    nouvelUtilisateur: string
    roles: {
      ADMIN: string
      MEDECIN: string
      SECRETAIRE: string
      PATIENT: string
    }
    stats: {
      total: string
      comptesEnregistres: string
      medecins: string
      corpsMedical: string
      secretaires: string
      accueil: string
      admins: string
      accesComplet: string
      actifs: string
      inactifs: string
      operationnels: string
    }
    filtres: {
      recherche: string
      tousRoles: string
      tousStatuts: string
      actifsSeulement: string
      inactifsSeulement: string
    }
    table: {
      utilisateur: string
      role: string
      coordonnees: string
      creeLe: string
      chargement: string
      aucun: string
      aucunAide: string
      nomNonRenseigne: string
      vous: string
      nonRenseigne: string
      actif: string
      suspendu: string
      modifier: string
      pasDesactiverSoi: string
      suspendre: string
      activer: string
      pasSupprimerSoi: string
      supprimer: string
    }
    form: {
      creerTitre: string
      creerSousTitre: string
      roleAcces: string
      medecinDesc: string
      secretaireDesc: string
      adminDesc: string
      identifiant: string
      emailObligatoire: string
      email: string
      prenom: string
      nom: string
      telephone: string
      specialite: string
      placeholderSpecialite: string
      numeroOrdre: string
      placeholderNumeroOrdre: string
      motDePasse: string
      genererMotDePasse: string
      copie: string
      placeholderMotDePasse: string
      copierMotDePasse: string
      activerImmediatement: string
      creationEnCours: string
      creerCompte: string
      modifierTitre: string
      modifierSousTitre: string
      roleMetier: string
      fixeCreation: string
      roleActuel: string
      roleNonModifiable: string
      compteActif: string
      enregistrement: string
      sauvegarder: string
    }
    suppression: {
      titre: string
      irreversible: string
      confirmation: string
      revocation: string
      enCours: string
      definitivement: string
    }
    messages: {
      cree: string
      erreurCreation: string
      misAJour: string
      erreurModification: string
      compteActive: string
      compteDesactive: string
      erreurStatut: string
      supprime: string
      erreurSuppression: string
    }
  }
  ordonnances: {
    titre: string
    sousTitre: string
    creer: string
    ans: string
    recherche: string
    statutLabel: string
    statuts: {
      ALL: string
      ACTIVE: string
      MODIFIEE: string
      ANNULEE: string
    }
    table: {
      registre: string
      nombre: string
      chargement: string
      aucune: string
      aucuneAide: string
      numero: string
      prescripteur: string
      prescription: string
      autres: string
      masquerDetails: string
      voirLignes: string
      imprimer: string
      historique: string
      corriger: string
      annuler: string
    }
    lignes: {
      titreDefaut: string
      titreCorrection: string
      ajouter: string
      ajouterAutre: string
      numero: string
      supprimer: string
      medicament: string
      dosage: string
      placeholderDosage: string
      quantite: string
      delivreCabinet: string
      enStock: string
      stockInsuffisant: string
      forme: string
      doseParPrise: string
      placeholderDose: string
      voie: string
      frequence: string
      placeholderFrequence: string
      duree: string
      placeholderDuree: string
      instructions: string
      placeholderInstructions: string
      voies: {
        ORALE: string
        SUBLINGUALE: string
        INJECTABLE_IV: string
        INJECTABLE_IM: string
        INJECTABLE_SC: string
        CUTANEE: string
        INHALATION: string
        OCULAIRE: string
        AURICULAIRE: string
        NASALE: string
        RECTALE: string
        AUTRE: string
      }
    }
    combobox: {
      placeholder: string
      cabinet: string
      rupture: string
      utiliser: string
    }
    creation: {
      consultation: string
      selectionner: string
      consultationDefaut: string
      generation: string
      valider: string
    }
    correction: {
      titre: string
      patient: string
      tracabilite: string
      explication: string
      motif: string
      placeholderMotif: string
      enregistrement: string
      enregistrer: string
    }
    annulation: {
      titre: string
      explication: string
      motif: string
      placeholderMotif: string
      retour: string
      enCours: string
      confirmer: string
    }
    historique: {
      titre: string
      sousTitre: string
      motif: string
      initiale: string
      nouvelle: string
    }
    messages: {
      cree: string
      erreurCreation: string
      corrigee: string
      erreurModification: string
      annulee: string
      erreurAnnulation: string
    }
  }
  examens: {
    titre: string
    sousTitre: string
    sansFacturation: string
    prescrire: string
    ans: string
    praticien: string
    categories: {
      BIOLOGIE: string
      IMAGERIE: string
      AUTRE: string
    }
    categoriesLongues: {
      BIOLOGIE: string
      IMAGERIE: string
      AUTRE: string
    }
    statuts: {
      ACTIVE: string
      MODIFIEE: string
      ANNULEE: string
    }
    filtres: {
      toutes: string
      laboratoire: string
      radiologie: string
      autres: string
      reinitialiser: string
      effacer: string
      recherche: string
      tous: string
      actives: string
      modifiees: string
      annulees: string
    }
    table: {
      titreBio: string
      titreImg: string
      titreAutre: string
      titreTous: string
      aide: string
      chargement: string
      aucuneBio: string
      aucune: string
      aucunResultatFiltres: string
      aucunePrescription: string
      effacerFiltres: string
      numero: string
      prescripteur: string
      analysesPrescrites: string
      examensPrescrits: string
      autres: string
      aucunExamen: string
      apercu: string
      imprimer: string
      audit: string
      modifier: string
      annuler: string
    }
    detail: {
      titre: string
      consultation: string
      patient: string
      delivreePar: string
      le: string
      apercu: string
      imprimer: string
      renseignements: string
      precautions: string
      aucuneInstruction: string
    }
    lignes: {
      titre: string
      ajouter: string
      numero: string
      supprimerLigne: string
      supprimer: string
      nom: string
      placeholderNom: string
      categorie: string
      instructions: string
      placeholderInstructions: string
    }
    creation: {
      titre: string
      consultation: string
      selectionner: string
      consultationDefaut: string
      consultationDu: string
      renseignements: string
      placeholderRenseignements: string
      enCours: string
      valider: string
    }
    modification: {
      titre: string
      motif: string
      placeholderMotif: string
      enCours: string
      valider: string
    }
    annulation: {
      titre: string
      explication: string
      motif: string
      placeholderMotif: string
      enCours: string
      confirmer: string
    }
    historique: {
      titre: string
      aucune: string
      motif: string
      anciens: string
    }
    apercu: {
      titre: string
      imprimer: string
    }
    messages: {
      selectionnerConsultation: string
      auMoinsUnExamen: string
      creee: string
      erreurCreation: string
      motifCorrectionObligatoire: string
      demandeSansExamen: string
      modifiee: string
      erreurModification: string
      motifAnnulationObligatoire: string
      annulee: string
      erreurAnnulation: string
    }
  }
  agenda: {
    rappelsTitre: string
    statuts: {
      PLANIFIE: string
      CONFIRME: string
      ANNULE: string
      NON_VENU: string
      TERMINE: string
    }
    statutSelect: {
      annulerRdv: string
      patientNonVenu: string
      corrigerConfirme: string
      retablirPlanifie: string
      confirmAnnuler: string
      confirmNonVenu: string
    }
    filtres: {
      recherche: string
      statut: string
      tousStatuts: string
      medecin: string
      tousMedecins: string
      absent: string
      toutesDates: string
      datePrecise: string
      intervalle: string
      debut: string
      fin: string
      a: string
    }
    liste: {
      titre: string
      pagination: string
      affichagePage: string
      chargement: string
      aucun: string
      aucunAide: string
      colDateHeure: string
      colType: string
      colPaiement: string
      colMotif: string
    }
    ligne: {
      aucunContact: string
      medecinAbsent: string
      suivi: string
      consultation: string
      voirOrigine: string
      origine: string
      paye: string
      impaye: string
      gratuit: string
      encaisser: string
      voirConsultation: string
      consulter: string
      aucunCourriel: string
      rappelDejaEnvoye: string
      envoyerRappel: string
      modifierRdv: string
      editer: string
      confirmAnnuler: string
      annulerRdv: string
      annuler: string
      retablirTitre: string
      retablir: string
      confirmSupprimer: string
      supprimer: string
    }
    calendrier: {
      aujourdhui: string
      vueJour: string
      vueSemaine: string
      creneauFixe: string
      deuxRdvImpossible: string
      creneau: string
      absentAujourdhui: string
      conflit: string
      conflitCourt: string
      creneauOccupe: string
    }
    creneaux: {
      choisir: string
      recherche: string
      absent: string
      aucun: string
      journeeComplete: string
      libres: string
      horairesNonRenseignes: string
    }
  }
  agendaForm: {
    creerTitre: string
    modifierTitre: string
    patient: string
    selectionnerPatient: string
    medecin: string
    selectionnerMedecin: string
    absentAujourdhui: string
    absent: string
    present: string
    medecinAbsentCreation: string
    medecinAbsentModification: string
    date: string
    heure: string
    typeVisite: string
    consultation: string
    suivi: string
    suiviGrise: string
    eligible: string
    motifSuivi: string
    placeholderMotifSuivi: string
    enregistrement: string
    confirmer: string
    modification: string
    enregistrerModifications: string
    encaissement: {
      titrePaye: string
      titre: string
      designation: string
      fraisConsultation: string
      montant: string
      enregistre: string
      confirme: string
      explication: string
      imprimerRecu: string
      plusTard: string
      enCours: string
      maintenant: string
    }
    messages: {
      presenceMaj: string
      erreurPresence: string
      paiementEncaisse: string
      erreurEncaissement: string
      aucuneFacture: string
      erreurFacture: string
      planifie: string
      suiviPlanifie: string
      erreurPlanification: string
      modifie: string
      erreurModification: string
      statutMaj: string
      transitionInterdite: string
      annule: string
      erreurAnnulation: string
      supprime: string
      erreurSuppression: string
      rappelEnvoye: string
      erreurRappel: string
      rappelsGroupes: string
      sansEmail: string
      erreurRappels: string
      consultationEnregistree: string
      erreurConsultation: string
      consultationModifiee: string
      erreurModifConsultation: string
      erreurOrigine: string
    }
  }
  agendaConsult: {
    rediger: string
    patient: string
    patientTitre: string
    rdvDu: string
    dossierCles: string
    allergies: string
    aucuneAllergie: string
    antecedents: string
    aucunAntecedent: string
    motifConsultation: string
    placeholderMotif: string
    constantes: string
    imc: string
    imcCategories: {
      insuffisance: string
      normal: string
      surpoids: string
      obesite: string
    }
    temp: string
    temperature: string
    tension: string
    pouls: string
    poulsBpm: string
    poids: string
    poidsKg: string
    taille: string
    tailleCm: string
    observations: string
    placeholderObservations: string
    diagnostic: string
    diagnosticTitre: string
    placeholderDiagnostic: string
    compteRendu: string
    placeholderCompteRendu: string
    dateSuivi: string
    dateSuiviAide: string
    enregistrement: string
    validerTerminer: string
    enregistrer: string
    motifModification: string
    justification: string
    placeholderCorrection: string
    motif: string
    motifTitre: string
    detail: {
      modifierTitre: string
      titre: string
      consultationDu: string
      dateSuivi: string
      aucuneObservation: string
      nonRenseigne: string
      aucunCompteRendu: string
      historique: string
      modifiePar: string
      motif: string
      champsModifies: string
      registreOrdonnances: string
      registreExamens: string
      modifier: string
    }
    origine: {
      titre: string
      sousTitre: string
      chargement: string
      medecinOrigine: string
      dateConsultation: string
      statutPaiement: string
      paye: string
      nonRenseigne: string
      observations: string
      compteRendu: string
      ordonnancesDelivrees: string
      aucuneOrdonnance: string
      ordonnanceNo: string
      medicaments: string
      posologie: string
      duree: string
      indisponible: string
    }
    prescriptions: {
      ordonnances: string
      gererOrdonnances: string
      ouvrirOrdonnances: string
      aucuneOrdonnance: string
      imprimer: string
      prise: string
      frequence: string
      voie: string
      aucunMedicament: string
      examens: string
      gererExamens: string
      ouvrirExamens: string
      aucunExamen: string
      demandeNo: string
      renseignements: string
      prestataireExterne: string
    }
  }
  pages: {
    dashboardTitre: string
    consultationsTitre: string
    ordonnancesTitre: string
    examensTitre: string
    facturationTitre: string
    stocksTitre: string
    planningTitre: string
    utilisateursTitre: string
    auditTitre: string
  }
}

export const DICTIONNAIRES: Record<Langue, DictionnaireI18n> = {
  fr: {
    commun: {
      langue: "Langue",
      rechercher: "Rechercher",
      reinitialiser: "Réinitialiser",
      filtresAvances: "Filtres avancés",
      ajouter: "Ajouter",
      modifier: "Modifier",
      supprimer: "Supprimer",
      annuler: "Annuler",
      enregistrer: "Enregistrer",
      fermer: "Fermer",
      actions: "Actions",
      chargement: "Chargement...",
      precedent: "Précédent",
      suivant: "Suivant",
      exporterPdf: "Exporter PDF",
      copier: "Copier",
      copie: "Copié",
      envoyer: "Envoyer",
      statut: "Statut",
      date: "Date",
      heure: "Heure",
      patient: "Patient",
      medecin: "Médecin",
      tous: "Tous",
      aucunResultat: "Aucun résultat trouvé",
    },
    nav: {
      appNom: "Gestion Patients",
      tableauBord: "Tableau de bord",
      patients: "Patients",
      rendezVous: "Rendez-vous",
      teleconsultations: "Téléconsultation",
      planning: "Planning des médecins",
      consultations: "Consultations",
      ordonnances: "Ordonnances",
      examens: "Examens médicaux",
      facturation: "Facturation",
      stocks: "Pharmacie & stocks",
      utilisateurs: "Utilisateurs",
      journalAudit: "Journal d'audit",
      deconnexion: "Déconnexion",
      monProfil: "Accéder à mon profil",
      roles: {
        ADMIN: "Admin",
        MEDECIN: "Médecin",
        SECRETAIRE: "Secrétaire",
        PATIENT: "Patient",
      },
    },
    auth: {
      titreConnexionPrefix: "Bon",
      titreConnexionAccent: "retour",
      sousTitreConnexion: "Connectez-vous pour accéder à la gestion de vos patients.",
      nomUtilisateur: "Nom d'utilisateur",
      placeholderUtilisateur: "Entrez votre nom d'utilisateur",
      motDePasse: "Mot de passe",
      placeholderMotDePasse: "Entrez votre mot de passe",
      motDePasseOublie: "Mot de passe oublié ?",
      seConnecter: "Se connecter",
      connexionEnCours: "Connexion en cours...",
      erreurReseau: "Impossible de contacter le serveur. Veuillez vérifier que le backend est en cours d'exécution.",
      erreurIdentifiants: "Identifiants incorrects ou compte inactif. Veuillez réessayer.",
      erreurGenerique: "Une erreur est survenue lors de la connexion.",
    },
    profil: {
      titre: "Mon profil",
      sousTitre: "Gérez vos informations personnelles et les détails de votre compte",
      chargement: "Chargement du profil...",
      erreurChargement: "Impossible de charger votre profil. Veuillez vous reconnecter.",
      carteLangueTitre: "Langue de l'interface",
      carteLangueDesc: "Choisissez la langue d'affichage de l'application (Français, Malagasy ou English).",
      langueEnregistree: "Préférence de langue mise à jour.",
    },
    patients: {
      titre: "Gestion des Patients",
      sousTitre: "Consultez, enregistrez et mettez à jour les dossiers médicaux complets",
      nouveau: "Nouveau Patient",
      placeholderRecherche: "Rechercher par nom, prénom, téléphone, courriel...",
      pathologie: "Pathologie / Antécédent",
      medecinTraitant: "Médecin traitant",
      sexe: "Sexe",
      groupeSanguin: "Groupe",
      periodeDu: "Visite / dossier du",
      periodeAu: "Au",
      dossierMedical: "Dossier médical",
    },
    rendezVous: {
      titre: "Agenda & Rendez-vous",
      sousTitre: "Gérez les rendez-vous des patients et le planning médical en temps réel",
      nouveau: "Nouveau RDV",
      rappels24h: "Rappels 24h",
      envoiEnCours: "Envoi...",
      liste: "Liste",
      calendrier: "Calendrier",
      rappel: "Rappel",
      rappele: "Rappelé",
      teleconsultation: "Téléconsultation",
      cabinet: "Au cabinet",
    },
    teleconsultations: {
      titre: "Téléconsultation",
      sousTitre: "Consultations médicales à distance par visioconférence sécurisée",
      nouvelleSeance: "Nouvelle téléconsultation",
      rejoindreSalle: "Ouvrir la salle vidéo",
      demarrer: "Démarrer la séance",
      terminer: "Terminer",
      annuler: "Annuler",
      copierLienPatient: "Copier le lien patient",
      lienCopie: "Lien copié",
      envoyerInvitation: "Envoyer le lien par e-mail",
      ouvrirOnglet: "Ouvrir en plein écran",
      quitterSalle: "Fermer la salle",
      notesSeance: "Notes de téléconsultation",
      enregistrerNotes: "Enregistrer les notes",
      aucuneSeance: "Aucune séance de téléconsultation",
      statuts: {
        PLANIFIEE: "Planifiée",
        EN_COURS: "En cours",
        TERMINEE: "Terminée",
        ANNULEE: "Annulée",
      },
      publicTitre: "Salle de téléconsultation",
      publicSousTitre: "Vous allez rejoindre votre consultation vidéo avec votre praticien.",
      publicRejoindreBouton: "Rejoindre la visioconférence",
      publicInvalide: "Lien de téléconsultation introuvable ou expiré.",
      publicTerminee: "Cette séance de téléconsultation est terminée ou annulée.",
      selectionnerRdv: "Choisir un rendez-vous", aucunRdvEligible: "Aucun rendez-vous à distance disponible.",
      chargement: "Chargement des séances…", erreurChargement: "Impossible de charger les téléconsultations.",
      erreurCreation: "Impossible de planifier cette téléconsultation.", creationReussie: "Téléconsultation planifiée.",
      demarrageErreur: "Impossible de démarrer la séance.", finErreur: "Impossible de terminer la séance.",
      annulationConfirmee: "Téléconsultation annulée.", notesEnregistrees: "Notes enregistrées.",
      patient: "Patient", medecin: "Médecin", date: "Date et heure", enAttenteActivation: "La salle vidéo sera disponible lorsque le médecin démarrera la séance.", actualiser: "Actualiser", videoError: "La salle vidéo est indisponible. Réessayez ou contactez le cabinet.",
    },
    dashboard: {
      chargement: "Chargement de votre tableau de bord...",
      salutation: "Bonjour",
      titreAdmin: "Tableau de bord Administrateur",
      roleMedecin: "Médecin Praticien",
      actualiser: "Actualiser",
      actualiserTitle: "Actualiser les données",
      presenceConfirmee: "Présence du patient confirmée avec succès. Il apparaît désormais dans la file d'attente.",
      presenceErreur: "Impossible de confirmer la présence.",
      secretaire: {
        patients: "Patients enregistrés", nouveauxPatients: "Nouveaux aujourd'hui", rdvJour: "RDV du jour",
        salleAttente: "En salle d'attente", rdvConfirmer: "À confirmer", consultationsJour: "Consultations du jour",
        facturesEmises: "Factures émises", encaisseJour: "Encaissé aujourd'hui",
      },
      medecin: {
        rdvJour: "RDV du jour", enAttente: "En attente", consultesJour: "Consultés aujourd'hui",
        totalActes: "Total actes", suivisRecommandes: "Suivis recommandés", suivisAVenir: "Suivis à venir",
      },
      admin: {
        patients: "Patients inscrits", consultations: "Total consultations", recettes: "Recettes encaissées",
        resteRecouvrer: "Reste à recouvrer", tauxRecouvrement: "Taux de recouvrement", totalRdv: "Total RDV",
        facturesImpayees: "Factures impayées", medecinsPresents: "Médecins présents aujourd'hui",
      },
    },
    stocks: {
      titre: "Pharmacie & stocks", sousTitre: "Le stock diminue à l'encaissement des factures de médicaments.",
      nouveauMedicament: "Nouveau médicament", recherchePlaceholder: "Rechercher un médicament…", commander: "À commander",
      actif: "Actif", modifie: "Médicament modifié.", ajoute: "Médicament ajouté au stock.",
      erreurEnregistrer: "Impossible d'enregistrer le médicament.", entreeEnregistree: "Réception enregistrée.",
      inventaireEnregistre: "Inventaire enregistré.", erreurMouvement: "Impossible d'enregistrer le mouvement.",
      medicament: "Médicament", prixUnitaire: "Prix unitaire", enStock: "En stock", seuil: "Seuil", actions: "Actions",
      chargement: "Chargement du stock…", aucunMedicament: "Aucun médicament trouvé.", desactive: "désactivé",
      rupture: "rupture", aCommander: "à commander", reception: "Réception (entrée)", ajustement: "Inventaire / ajustement",
      historique: "Historique des mouvements", nouveau: "Nouveau médicament", modifierMedicament: "Modifier le médicament",
      nom: "Nom", placeholderNom: "Ex : Amoxicilline", dosage: "Dosage", placeholderDosage: "Ex : 500 mg", forme: "Forme", unite: "Unité", placeholderUnite: "boîte, flacon, tube…", seuilAlerte: "Seuil d'alerte", stockInitial: "Stock initial",
      proposeMedecins: "Proposé aux médecins", stockExplainer: "La quantité en stock ne se modifie pas ici : utilisez « Réception » ou « Inventaire » pour qu'elle reste tracée.",
      annuler: "Annuler", enregistrer: "Enregistrer", enregistrerEnCours: "Enregistrement…", receptionTitre: "Réception de stock",
      inventaireTitre: "Inventaire / ajustement", quantiteRecue: "Quantité reçue", quantiteComptee: "Quantité comptée en rayon",
      motif: "Motif", motifLivraison: "Ex : Livraison du grossiste", motifInventaire: "Ex : Inventaire mensuel, boîtes périmées",
      valider: "Valider", historiqueTitre: "Historique", aucunMouvement: "Aucun mouvement enregistré.", date: "Date", type: "Type",
      variation: "Variation", stock: "Stock", motifAuteur: "Motif / auteur", par: "par", entree: "Entrée", sortie: "Sortie",
    },
    consultations: {
      titre: "Consultations médicales", dossiers: "dossiers", sousTitre: "Registre médical, constantes vitales, diagnostics et suivi des patients",
      recherchePlaceholder: "Rechercher par nom de patient, motif, diagnostic...", du: "Du :", au: "Au :", reinitialiserFiltres: "Réinitialiser les filtres",
      registre: "Registre des consultations", page: "Page", sur: "sur", resultat: "résultat", resultats: "résultats",
      chargement: "Chargement des dossiers médicaux…", patienter: "Veuillez patienter quelques instants", aucune: "Aucune consultation trouvée",
      aucunResultat: "Aucun dossier médical ne correspond à vos critères de recherche.", aucunResultatDescription: "Essayez de réinitialiser les filtres.",
      effacerFiltres: "Effacer les filtres", dateHeure: "Date & heure", patient: "Patient", medecin: "Médecin",
      motifDiagnostic: "Motif & diagnostic", indicateurs: "Indicateurs", paiement: "Paiement", action: "Action", sansContact: "Sans contact renseigné",
      motifNonPrecise: "Motif non précisé", diagnostic: "Diag :", enAttente: "En attente", constantes: "Constantes", sansConstantes: "Sans constantes",
      suiviPrevu: "Suivi prévu", paye: "Payé", impaye: "Impayé", gratuit: "Gratuit", consulter: "Consulter", consultation: "consultation",
      consultations: "consultations", precedent: "Précédent", suivant: "Suivant", suiviGratuit: "Suivi gratuit", ans: "ans", neLe: "Né le",
      modifierConsultation: "Modifier cette consultation", fermerDossier: "Fermer le dossier", modificationReglementee: "Modification réglementée du dossier médical",
      motifConsultation: "Motif de consultation", diagnosticLabel: "Diagnostic", observationsCliniques: "Observations cliniques", compteRenduMedical: "Compte-rendu médical",
    },
    facturation: {
      titre: "Facturation & règlements", sousTitre: "Suivi des paiements, encaissement et impression des reçus officiels",
      nouvelleFacture: "Nouvelle facture", factureEnregistree: "Facture enregistrée avec succès.", erreurCreation: "Erreur lors de la création de la facture.",
      factureEncaissee: "Facture encaissée avec succès.", erreurEncaissement: "Impossible d'encaisser cette facture.", rendezVousConfirme: "Le rendez-vous associé est confirmé.",
      recherchePlaceholder: "Rechercher par patient, libellé...", type: "Type :", tousTypes: "Tous les types", consultation: "Consultation",
      medicaments: "Médicaments", statut: "Statut :", tousStatuts: "Tous les statuts", impayee: "Impayée", payee: "Payée", annulee: "Annulée",
      registre: "Registre des factures", chargement: "Chargement des factures...", aucune: "Aucune facture trouvée.", modifierFiltres: "Modifiez vos filtres de recherche.",
      referenceDate: "Réf. & date", patient: "Patient", designation: "Désignation", montant: "Montant", action: "Action", encaisser: "Encaisser", recu: "Reçu",
      patientSelectionner: "Sélectionner un patient", attacherRdv: "Rattacher à un rendez-vous planifié", liaisonAutomatique: "Liaison automatique lors de l'encaissement",
      rdvConfirmePaiement: "Le rendez-vous sélectionné sera automatiquement confirmé lors du règlement de cette facture.", typePrestation: "Type de prestation",
      consultationMedicale: "Consultation médicale", designationConsultationDefaut: "Frais de consultation", designationMotif: "Désignation / motif", placeholderDesignation: "Ex : Frais de consultation, acte médical...",
      montantTotal: "Montant total (Ar)", tarifStandard: "Tarif standard : 20 000 Ar", annulerAction: "Annuler", creation: "Création...", creerFacture: "Créer la facture",
    },
    audit: {
      accesRestreint: "Accès restreint",
      reserveAdmin: "Le journal d'audit est strictement réservé aux Administrateurs du système.",
      retourPatients: "Retourner aux patients",
      rubrique: "Administration & Sécurité",
      entrees: "entrées",
      description: "Qui a consulté, créé, modifié ou supprimé quoi, quand et depuis quelle adresse. Les entrées ne sont pas modifiables.",
      actualiser: "Actualiser",
      recherchePlaceholder: "Utilisateur, adresse de l'API, IP...",
      du: "Du",
      au: "au",
      echecsSeulement: "Refus et erreurs seulement",
      filtres: {
        tous: "Toutes les actions",
        CONNEXION: "Connexions",
        ECHEC_CONNEXION: "Échecs de connexion",
        MOT_DE_PASSE: "Mot de passe oublié",
        CONSULTATION: "Consultations de dossiers",
        CREATION: "Créations",
        MODIFICATION: "Modifications",
        SUPPRESSION: "Suppressions",
      },
      actions: {
        CONNEXION: "Connexion",
        ECHEC_CONNEXION: "Échec de connexion",
        MOT_DE_PASSE: "Mot de passe oublié",
        CONSULTATION: "Consultation",
        CREATION: "Création",
        MODIFICATION: "Modification",
        SUPPRESSION: "Suppression",
      },
      colUtilisateur: "Utilisateur",
      colAction: "Action",
      colRessource: "Ressource",
      colResultat: "Résultat",
      colIp: "Adresse IP",
      chargement: "Chargement du journal…",
      erreur: "Impossible de charger le journal (vérifiez les dates saisies).",
      aucune: "Aucune entrée",
      modifierCriteres: "Modifiez vos critères de recherche.",
      anonyme: "anonyme",
      reussie: "Réussie",
      refusee: "Refusée",
      page: "Page",
    },
    planning: {
      sousTitre: "Horaires de consultation, gardes et absences : la prise de rendez-vous en tient compte automatiquement.",
      medecin: "Médecin",
      absentAujourdhui: "absent aujourd'hui",
      lectureSeule: "(lecture seule : le planning est géré par le secrétariat)",
      aucunMedecin: "Aucun médecin enregistré.",
      chargement: "Chargement…",
      jours: ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"],
      du: "Du",
      auInclus: "Au (inclus)",
      le: "Le",
      de: "De",
      a: "À",
      lendemain: "(lendemain)",
      motifFacultatif: "Motif (facultatif)",
      type: "Type",
      supprimer: "Supprimer",
      typesAbsence: {
        CONGE: "Congé",
        FORMATION: "Formation",
        MALADIE: "Maladie",
        AUTRE: "Autre",
      },
      horaires: {
        titre: "Horaires de consultation",
        aucunePlage: "Aucune plage définie : les rendez-vous peuvent être pris à toute heure.",
        seulementPlages: "Les rendez-vous ne peuvent être pris que pendant ces plages.",
        pasDeConsultation: "Pas de consultation",
        jour: "Jour",
        ajouter: "Ajouter la plage",
        ajoutee: "Plage horaire ajoutée.",
        erreurAjout: "Impossible d'ajouter la plage.",
        erreurSuppression: "Impossible de supprimer la plage.",
      },
      absences: {
        titre: "Absences prévues",
        aucune: "Aucune absence à venir.",
        rdvConcernes: "{n} RDV concerné(s)",
        supprimer: "Supprimer l'absence",
        placeholderMotif: "Ex : congrès de cardiologie",
        declarer: "Déclarer l'absence",
        enregistree: "Absence enregistrée.",
        enregistreeRdv: "Absence enregistrée. {n} rendez-vous à réaffecter ou décaler.",
        erreurAjout: "Impossible d'enregistrer l'absence.",
        erreurSuppression: "Impossible de supprimer l'absence.",
      },
      gardes: {
        titre: "Gardes",
        description: "Nuits, week-ends, jours fériés : en plus des horaires habituels. Plusieurs médecins peuvent être de garde en même temps.",
        aucune: "Aucune garde à venir.",
        supprimer: "Supprimer la garde",
        placeholderMotif: "Ex : garde de nuit, week-end",
        ajouter: "Ajouter la garde",
        enregistree: "Garde enregistrée : les rendez-vous sont possibles sur ce créneau.",
        erreurAjout: "Impossible d'enregistrer la garde.",
        erreurSuppression: "Impossible de supprimer la garde.",
        enCours: "De garde en ce moment",
      },
      reaffectation: {
        titre: "Rendez-vous à réaffecter",
        description: "Rendez-vous à venir dont le médecin est absent ou hors de ses horaires. Choisissez un remplaçant disponible à ce créneau (✓ = même spécialité), ou décalez le rendez-vous.",
        aucun: "Aucun rendez-vous à réaffecter.",
        colMedecinPrevu: "Médecin prévu",
        colRemplacement: "Remplacement",
        choisir: "Choisir un remplaçant",
        aucunDisponible: "Aucun médecin disponible",
        reaffecter: "Réaffecter",
        ouDecaler: "ou décaler",
        confie: "Rendez-vous de {patient} confié à {medecin}.",
        erreur: "Impossible de réaffecter ce rendez-vous.",
      },
    },
    utilisateurs: {
      reserveAdmin: "Cet espace de gestion des comptes est strictement réservé aux Administrateurs du système.",
      titre: "Gestion des comptes utilisateurs",
      comptes: "comptes",
      sousTitre: "Créez des accès, attribuez les rôles métier et pilotez les autorisations du personnel.",
      nouvelUtilisateur: "Nouvel utilisateur",
      roles: {
        ADMIN: "Administrateur",
        MEDECIN: "Médecin",
        SECRETAIRE: "Secrétaire",
        PATIENT: "Patient",
      },
      stats: {
        total: "Total",
        comptesEnregistres: "Comptes enregistrés",
        medecins: "Médecins",
        corpsMedical: "Corps médical",
        secretaires: "Secrétaires",
        accueil: "Accueil & Réception",
        admins: "Admins",
        accesComplet: "Accès complet",
        actifs: "Actifs",
        inactifs: "inactif(s)",
        operationnels: "Comptes opérationnels",
      },
      filtres: {
        recherche: "Rechercher par nom, prénom, email, identifiant...",
        tousRoles: "Tous les rôles",
        tousStatuts: "Tous les statuts",
        actifsSeulement: "Actifs uniquement",
        inactifsSeulement: "Inactifs uniquement",
      },
      table: {
        utilisateur: "Utilisateur",
        role: "Rôle métier",
        coordonnees: "Coordonnées",
        creeLe: "Créé le",
        chargement: "Chargement des utilisateurs…",
        aucun: "Aucun utilisateur trouvé",
        aucunAide: "Modifiez vos critères de recherche ou ajoutez un nouvel utilisateur.",
        nomNonRenseigne: "Nom non renseigné",
        vous: "Vous",
        nonRenseigne: "Non renseigné",
        actif: "Actif",
        suspendu: "Suspendu",
        modifier: "Modifier l'utilisateur",
        pasDesactiverSoi: "Vous ne pouvez pas désactiver votre propre compte",
        suspendre: "Suspendre le compte",
        activer: "Activer le compte",
        pasSupprimerSoi: "Vous ne pouvez pas supprimer votre propre compte",
        supprimer: "Supprimer le compte",
      },
      form: {
        creerTitre: "Créer un utilisateur",
        creerSousTitre: "Définissez les accès et le rôle du nouvel agent hospitalier",
        roleAcces: "Rôle & Niveau d'accès *",
        medecinDesc: "Consultations, ordonnances",
        secretaireDesc: "Patients, rendez-vous",
        adminDesc: "Gestion complète & comptes",
        identifiant: "Identifiant de connexion *",
        emailObligatoire: "Adresse email *",
        email: "Adresse email",
        prenom: "Prénom",
        nom: "Nom",
        telephone: "Téléphone professionnel",
        specialite: "Spécialité",
        placeholderSpecialite: "ex: Médecine générale",
        numeroOrdre: "N° d'ordre",
        placeholderNumeroOrdre: "Inscription à l'Ordre des Médecins",
        motDePasse: "Mot de passe initial *",
        genererMotDePasse: "Générer un mot de passe fort",
        copie: "Copié !",
        placeholderMotDePasse: "Mot de passe ou généré automatiquement",
        copierMotDePasse: "Copier le mot de passe",
        activerImmediatement: "Activer immédiatement le compte",
        creationEnCours: "Création en cours…",
        creerCompte: "Créer le compte",
        modifierTitre: "Modifier l'utilisateur",
        modifierSousTitre: "Mettez à jour le rôle métier et les informations du profil",
        roleMetier: "Rôle métier",
        fixeCreation: "Fixé à la création",
        roleActuel: "Rôle actuel de l'utilisateur",
        roleNonModifiable: "Rôle non modifiable",
        compteActif: "Compte actif",
        enregistrement: "Enregistrement…",
        sauvegarder: "Sauvegarder",
      },
      suppression: {
        titre: "Supprimer l'utilisateur ?",
        irreversible: "Cette action est irréversible",
        confirmation: "Êtes-vous sûr de vouloir supprimer définitivement le compte de",
        revocation: "Toutes les permissions associées à ce compte seront révoquées immédiatement.",
        enCours: "Suppression…",
        definitivement: "Supprimer définitivement",
      },
      messages: {
        cree: "L'utilisateur a été créé avec succès.",
        erreurCreation: "Erreur lors de la création de l'utilisateur.",
        misAJour: "Les informations ont été mises à jour.",
        erreurModification: "Erreur lors de la modification.",
        compteActive: "Compte activé avec succès.",
        compteDesactive: "Compte désactivé avec succès.",
        erreurStatut: "Impossible de modifier le statut.",
        supprime: "Le compte utilisateur a été supprimé.",
        erreurSuppression: "Impossible de supprimer ce compte.",
      },
    },
    ordonnances: {
      titre: "Ordonnances Médicales",
      sousTitre: "Prescriptions sécurisées, lignes structurées, traçabilité des modifications et impression A4",
      creer: "Créer une ordonnance",
      ans: "ans",
      recherche: "Rechercher par numéro, patient, médicament...",
      statutLabel: "Statut :",
      statuts: {
        ALL: "Toutes",
        ACTIVE: "Actives",
        MODIFIEE: "Modifiées",
        ANNULEE: "Annulées",
      },
      table: {
        registre: "Registre officiel des ordonnances",
        nombre: "ordonnances",
        chargement: "Chargement des ordonnances...",
        aucune: "Aucune ordonnance trouvée",
        aucuneAide: "Les ordonnances rédigées lors des consultations apparaîtront ici.",
        numero: "N° Ordonnance",
        prescripteur: "Médecin Prescripteur",
        prescription: "Prescription",
        autres: "autres",
        masquerDetails: "Masquer détails",
        voirLignes: "Voir lignes détaillées",
        imprimer: "Imprimer l'ordonnance A4",
        historique: "Consulter l'historique d'audit des modifications",
        corriger: "Corriger l'ordonnance",
        annuler: "Annuler formellement l'ordonnance",
      },
      lignes: {
        titreDefaut: "Médicaments prescrits",
        titreCorrection: "Lignes de prescription",
        ajouter: "Ajouter un médicament",
        ajouterAutre: "Ajouter un autre médicament",
        numero: "Médicament n°",
        supprimer: "Supprimer",
        medicament: "Médicament *",
        dosage: "Dosage / Concentration",
        placeholderDosage: "Ex : 500 mg, 1 g",
        quantite: "Quantité à délivrer",
        delivreCabinet: "Délivré par le cabinet",
        enStock: "en stock",
        stockInsuffisant: "stock insuffisant",
        forme: "Forme",
        doseParPrise: "Dose par prise",
        placeholderDose: "Ex : 1 cp, 1 cuillère",
        voie: "Voie d'administration",
        frequence: "Fréquence / Prises *",
        placeholderFrequence: "Ex : 3 fois par jour, Matin et soir",
        duree: "Durée *",
        placeholderDuree: "Ex : 7 jours, 1 mois",
        instructions: "Instructions particulières",
        placeholderInstructions: "Ex : Prendre au milieu des repas, bien agiter avant emploi",
        voies: {
          ORALE: "Orale",
          SUBLINGUALE: "Sublinguale",
          INJECTABLE_IV: "Intraveineuse",
          INJECTABLE_IM: "Intramusculaire",
          INJECTABLE_SC: "Sous-cutanée",
          CUTANEE: "Cutanée / Locale",
          INHALATION: "Inhalation",
          OCULAIRE: "Oculaire",
          AURICULAIRE: "Auriculaire",
          NASALE: "Nasale",
          RECTALE: "Rectale",
          AUTRE: "Autre",
        },
      },
      combobox: {
        placeholder: "Tapez le nom, ex : Amoxicilline",
        cabinet: "Cabinet",
        rupture: "rupture",
        utiliser: "Utiliser « {nom} » (pharmacie extérieure)",
      },
      creation: {
        consultation: "Consultation *",
        selectionner: "Sélectionner une consultation...",
        consultationDefaut: "Consultation",
        generation: "Génération...",
        valider: "Valider l'ordonnance",
      },
      correction: {
        titre: "Correction de l'ordonnance",
        patient: "Patient :",
        tracabilite: "Traçabilité réglementaire obligatoire",
        explication: "Conformément aux exigences médicales, tout changement sur une ordonnance validée doit être justifié et sera consigné dans l'historique d'audit.",
        motif: "Motif médical de la correction *",
        placeholderMotif: "Ex : Remplacement pour intolérance digestive, adaptation de la posologie...",
        enregistrement: "Enregistrement...",
        enregistrer: "Enregistrer la correction",
      },
      annulation: {
        titre: "Annuler l'ordonnance",
        explication: "Cette action marquera l'ordonnance comme annulée. Un motif obligatoire doit être consigné.",
        motif: "Motif d'annulation *",
        placeholderMotif: "Ex : Erreur de diagnostic, prescription remplacée par un autre protocole...",
        retour: "Retour",
        enCours: "Annulation...",
        confirmer: "Confirmer l'annulation",
      },
      historique: {
        titre: "Historique d'audit",
        sousTitre: "Traçabilité complète des corrections apportées",
        motif: "Motif :",
        initiale: "Prescription initiale :",
        nouvelle: "Nouvelle prescription :",
      },
      messages: {
        cree: "Ordonnance rédigée et enregistrée avec succès.",
        erreurCreation: "Erreur lors de la création de l'ordonnance.",
        corrigee: "Ordonnance corrigée avec succès. L'historique d'audit a été mis à jour.",
        erreurModification: "Erreur lors de la modification de l'ordonnance.",
        annulee: "Ordonnance annulée formellement.",
        erreurAnnulation: "Erreur lors de l'annulation de l'ordonnance.",
      },
    },
    examens: {
      titre: "Demandes d'examens médicaux & Laboratoire",
      sousTitre: "Prescription et suivi des analyses biologiques et examens radiologiques.",
      sansFacturation: "Sans facturation interne",
      prescrire: "Prescrire un examen",
      ans: "ans",
      praticien: "Praticien",
      categories: {
        BIOLOGIE: "Biologie",
        IMAGERIE: "Imagerie",
        AUTRE: "Exploration",
      },
      categoriesLongues: {
        BIOLOGIE: "Analyse biologique / Laboratoire",
        IMAGERIE: "Imagerie médicale / Radiologie",
        AUTRE: "Autre examen / Exploration",
      },
      statuts: {
        ACTIVE: "Active",
        MODIFIEE: "Modifiée",
        ANNULEE: "Annulée",
      },
      filtres: {
        toutes: "Toutes",
        laboratoire: "Laboratoire & Biologie",
        radiologie: "Radiologie",
        autres: "Autres",
        reinitialiser: "Réinitialiser tous les critères",
        effacer: "Effacer",
        recherche: "Rechercher par n°, patient, médecin prescripteur, analyse...",
        tous: "Tous",
        actives: "Actives",
        modifiees: "Modifiées",
        annulees: "Annulées",
      },
      table: {
        titreBio: "Analyses de laboratoire prescrites",
        titreImg: "Examens radiologiques prescrits",
        titreAutre: "Autres explorations médicales",
        titreTous: "Registre des demandes d'examens",
        aide: "Cliquez sur une ligne pour afficher les détails et instructions",
        chargement: "Chargement des demandes d'examens...",
        aucuneBio: "Aucune analyse de laboratoire trouvée",
        aucune: "Aucune demande d'examens trouvée",
        aucunResultatFiltres: "Aucun résultat ne correspond à vos filtres de recherche. Essayez d'élargir vos critères.",
        aucunePrescription: "Aucune prescription d'examen n'a encore été enregistrée.",
        effacerFiltres: "Effacer les filtres",
        numero: "Numéro",
        prescripteur: "Médecin prescripteur",
        analysesPrescrites: "Analyses prescrites",
        examensPrescrits: "Examens prescrits",
        autres: "autre(s)",
        aucunExamen: "Aucun examen",
        apercu: "Aperçu officiel de la demande",
        imprimer: "Imprimer la demande",
        audit: "Audit médico-légal des modifications",
        modifier: "Modifier avec motif obligatoire",
        annuler: "Annuler la demande",
      },
      detail: {
        titre: "Détails de la demande",
        consultation: "Consultation",
        patient: "Patient :",
        delivreePar: "Délivrée par",
        le: "le",
        apercu: "Aperçu officiel",
        imprimer: "Imprimer A4",
        renseignements: "Renseignements cliniques & Contexte",
        precautions: "Précautions :",
        aucuneInstruction: "Aucune instruction particulière",
      },
      lignes: {
        titre: "Examens prescrits",
        ajouter: "Ajouter un examen",
        numero: "Examen n°",
        supprimerLigne: "Supprimer cette ligne",
        supprimer: "Supprimer",
        nom: "Nom de l'examen *",
        placeholderNom: "Ex : NFS + CRP, Radiographie pulmonaire...",
        categorie: "Catégorie *",
        instructions: "Instructions / Précautions",
        placeholderInstructions: "Ex : À jeun le matin, vessie pleine, face et profil...",
      },
      creation: {
        titre: "Nouvelle demande d'examens médicaux",
        consultation: "Consultation *",
        selectionner: "-- Sélectionner une consultation du patient --",
        consultationDefaut: "Consultation",
        consultationDu: "Consultation du",
        renseignements: "Renseignements cliniques",
        placeholderRenseignements: "Ex : Bilan préopératoire, suspicion de pneumopathie, fièvre inexpliquée...",
        enCours: "Création en cours...",
        valider: "Valider la prescription",
      },
      modification: {
        titre: "Modifier la demande",
        motif: "Motif obligatoire de la modification *",
        placeholderMotif: "Ex : Précision du cliché radiologique, ajout d'un bilan complémentaire...",
        enCours: "Modification...",
        valider: "Valider les modifications",
      },
      annulation: {
        titre: "Annuler la demande",
        explication: "Une annulation est définitive. Elle préserve l'intégrité médico-légale du dossier patient et enregistre le motif de suppression.",
        motif: "Motif obligatoire de l'annulation *",
        placeholderMotif: "Ex : Erreur d'orientation, patient hospitalisé, examens réalisés sur place...",
        enCours: "Annulation...",
        confirmer: "Confirmer l'annulation",
      },
      historique: {
        titre: "Historique des modifications — Demande",
        aucune: "Aucune modification enregistrée pour cette demande.",
        motif: "Motif consigné :",
        anciens: "Anciens examens prescrits :",
      },
      apercu: {
        titre: "Aperçu officiel — Demande",
        imprimer: "Imprimer en format A4",
      },
      messages: {
        selectionnerConsultation: "Veuillez sélectionner une consultation.",
        auMoinsUnExamen: "Veuillez spécifier au moins un examen médical.",
        creee: "Demande d'examens {numero} créée avec succès.",
        erreurCreation: "Erreur lors de la création de la demande.",
        motifCorrectionObligatoire: "Le motif de correction est obligatoire.",
        demandeSansExamen: "La demande doit comporter au moins un examen.",
        modifiee: "Demande {numero} modifiée avec succès.",
        erreurModification: "Erreur lors de la mise à jour.",
        motifAnnulationObligatoire: "Le motif d'annulation est obligatoire.",
        annulee: "Demande d'examens {numero} annulée avec succès.",
        erreurAnnulation: "Erreur lors de l'annulation.",
      },
    },
    agenda: {
      rappelsTitre: "Envoyer les rappels par courriel pour les rendez-vous des prochaines 24h",
      statuts: {
        PLANIFIE: "Planifié",
        CONFIRME: "Confirmé",
        ANNULE: "Annulé",
        NON_VENU: "Non venu",
        TERMINE: "Terminé",
      },
      statutSelect: {
        annulerRdv: "Annuler le RDV",
        patientNonVenu: "Patient non venu",
        corrigerConfirme: "Corriger : Confirmé",
        retablirPlanifie: "Rétablir en Planifié",
        confirmAnnuler: "Êtes-vous sûr de vouloir annuler ce rendez-vous ?",
        confirmNonVenu: "Marquer le patient comme non venu ? Sa facture impayée sera annulée.",
      },
      filtres: {
        recherche: "Rechercher par patient, motif...",
        statut: "Statut :",
        tousStatuts: "Tous les statuts",
        medecin: "Médecin :",
        tousMedecins: "Tous les médecins",
        absent: "Absent",
        toutesDates: "Toutes dates",
        datePrecise: "Date précise",
        intervalle: "Intervalle",
        debut: "Début",
        fin: "Fin",
        a: "à",
      },
      liste: {
        titre: "Rendez-vous programmés",
        pagination: "Page {page} sur {total} ({n} résultat(s))",
        affichagePage: "Affichage page {page} sur {total}",
        chargement: "Chargement de l'agenda…",
        aucun: "Aucun rendez-vous trouvé",
        aucunAide: "Modifiez vos filtres ou planifiez un nouveau créneau.",
        colDateHeure: "Date & Heure",
        colType: "Type",
        colPaiement: "Paiement",
        colMotif: "Motif",
      },
      ligne: {
        aucunContact: "Aucun contact",
        medecinAbsent: "Médecin absent",
        suivi: "Suivi",
        consultation: "Consultation",
        voirOrigine: "Consulter les détails et ordonnances de la visite d'origine",
        origine: "Origine",
        paye: "Payé",
        impaye: "Impayé",
        gratuit: "Gratuit",
        encaisser: "Encaisser",
        voirConsultation: "Voir Consultation",
        consulter: "Consulter",
        aucunCourriel: "Aucun courriel renseigné pour ce patient",
        rappelDejaEnvoye: "Rappel déjà envoyé le {date} (cliquer pour renvoyer)",
        envoyerRappel: "Envoyer un rappel par courriel à {email}",
        modifierRdv: "Modifier le rendez-vous",
        editer: "Éditer",
        confirmAnnuler: "Êtes-vous sûr de vouloir annuler ce rendez-vous ? Le créneau horaire sera libéré.",
        annulerRdv: "Annuler le rendez-vous",
        annuler: "Annuler",
        retablirTitre: "Rétablir le rendez-vous au statut Planifié",
        retablir: "Rétablir",
        confirmSupprimer: "Voulez-vous vraiment supprimer définitivement ce rendez-vous ?",
        supprimer: "Supprimer définitivement",
      },
      calendrier: {
        aujourdhui: "Aujourd'hui",
        vueJour: "Vue Jour",
        vueSemaine: "Vue Semaine",
        creneauFixe: "Créneau d'affichage fixe 30 min :",
        deuxRdvImpossible: "2 RDV même heure = Impossible",
        creneau: "Créneau",
        absentAujourdhui: "Absent aujourd'hui",
        conflit: "Conflit : 2 RDV à la même heure impossible !",
        conflitCourt: "Conflit heure !",
        creneauOccupe: "Ce créneau a déjà un rendez-vous à cette heure exacte. Impossible de planifier deux rendez-vous à la même heure.",
      },
      creneaux: {
        choisir: "Choisissez un médecin et une date pour voir les créneaux libres.",
        recherche: "Recherche des créneaux libres…",
        absent: "Médecin absent ce jour-là ({motif}) : choisissez une autre date ou un autre médecin.",
        aucun: "Aucun créneau libre ce jour-là",
        journeeComplete: " (journée complète ou pas de consultation)",
        libres: "{n} créneau(x) libre(s) de {duree} min",
        horairesNonRenseignes: " (horaires du médecin non renseignés : 8h-17h)",
      },
    },
    agendaForm: {
      creerTitre: "Planifier un nouveau rendez-vous",
      modifierTitre: "Modifier le rendez-vous",
      patient: "Patient *",
      selectionnerPatient: "Sélectionner un patient",
      medecin: "Médecin *",
      selectionnerMedecin: "Sélectionner un médecin",
      absentAujourdhui: "Absent aujourd'hui",
      absent: "Absent",
      present: "Présent",
      medecinAbsentCreation: "Ce médecin est absent aujourd'hui. Veuillez sélectionner une autre date ou un autre médecin.",
      medecinAbsentModification: "Ce médecin est absent aujourd'hui. Déplacement impossible à la date du jour.",
      date: "Date *",
      heure: "Heure *",
      typeVisite: "Type de visite *",
      consultation: "Consultation",
      suivi: "Suivi",
      suiviGrise: "Option Suivi grisée : aucune consultation payante de ce patient dans les 15 derniers jours.",
      eligible: "Patient éligible au suivi gratuit.",
      motifSuivi: "Motif du suivi",
      placeholderMotifSuivi: "Ex : Suivi post-traitement, évolution clinique...",
      enregistrement: "Enregistrement...",
      confirmer: "Confirmer le rendez-vous",
      modification: "Modification...",
      enregistrerModifications: "Enregistrer les modifications",
      encaissement: {
        titrePaye: "Paiement encaissé",
        titre: "Encaissement des frais de consultation",
        designation: "Désignation",
        fraisConsultation: "Frais de consultation",
        montant: "Montant à régler",
        enregistre: "Paiement enregistré avec succès !",
        confirme: "Le rendez-vous est maintenant confirmé. Vous pouvez imprimer le reçu officiel pour le patient.",
        explication: "Le patient paie les frais de consultation à l'accueil. L'encaissement confirmera automatiquement le rendez-vous.",
        imprimerRecu: "Imprimer le reçu",
        plusTard: "Plus tard",
        enCours: "Encaissement...",
        maintenant: "Encaisser maintenant",
      },
      messages: {
        presenceMaj: "Statut de présence mis à jour avec succès.",
        erreurPresence: "Erreur lors de la modification de présence.",
        paiementEncaisse: "Paiement encaissé avec succès. Rendez-vous confirmé.",
        erreurEncaissement: "Erreur lors de l'encaissement.",
        aucuneFacture: "Aucune facture impayée trouvée pour ce rendez-vous.",
        erreurFacture: "Erreur lors de la récupération de la facture.",
        planifie: "Rendez-vous planifié avec succès.",
        suiviPlanifie: "Rendez-vous de suivi gratuit planifié avec succès.",
        erreurPlanification: "Erreur lors de la planification.",
        modifie: "Rendez-vous modifié avec succès.",
        erreurModification: "Erreur lors de la modification.",
        statutMaj: "Statut du rendez-vous mis à jour.",
        transitionInterdite: "Transition de statut interdite.",
        annule: "Rendez-vous annulé. Le créneau est désormais libre.",
        erreurAnnulation: "Erreur lors de l'annulation.",
        supprime: "Rendez-vous définitivement supprimé.",
        erreurSuppression: "Erreur lors de la suppression.",
        rappelEnvoye: "Rappel envoyé par courriel.",
        erreurRappel: "Impossible d'envoyer le rappel.",
        rappelsGroupes: "Rappels 24h : {envoyes} envoyé(s) sur {eligibles} éligible(s)",
        sansEmail: " ({n} sans e-mail)",
        erreurRappels: "Erreur lors de l'envoi groupé des rappels.",
        consultationEnregistree: "Consultation enregistrée avec succès. Rendez-vous passé à Terminé.",
        erreurConsultation: "Erreur lors de l'enregistrement de la consultation.",
        consultationModifiee: "Consultation modifiée avec succès.",
        erreurModifConsultation: "Erreur lors de la modification de la consultation.",
        erreurOrigine: "Impossible de charger la consultation d'origine.",
      },
    },
    agendaConsult: {
      rediger: "Rédiger la consultation",
      patient: "Patient :",
      patientTitre: "Patient",
      rdvDu: "RDV du",
      dossierCles: "Dossier patient — Données médicales clés",
      allergies: "⚠️ Allergies connues :",
      aucuneAllergie: "Aucune allergie signalée",
      antecedents: "📋 Antécédents médicaux :",
      aucunAntecedent: "Aucun antécédent répertorié",
      motifConsultation: "Motif de consultation *",
      placeholderMotif: "Ex: Douleurs abdominales, fièvre...",
      constantes: "Constantes physiologiques",
      imc: "IMC",
      imcCategories: {
        insuffisance: "Insuffisance pondérale",
        normal: "Corpulence normale",
        surpoids: "Surpoids",
        obesite: "Obésité",
      },
      temp: "Temp. (°C)",
      temperature: "Température",
      tension: "Tension",
      pouls: "Pouls",
      poulsBpm: "Pouls (bpm)",
      poids: "Poids",
      poidsKg: "Poids (kg)",
      taille: "Taille",
      tailleCm: "Taille (cm)",
      observations: "Observations cliniques",
      placeholderObservations: "Auscultation, examen clinique...",
      diagnostic: "Diagnostic *",
      diagnosticTitre: "Diagnostic",
      placeholderDiagnostic: "Hypothèse ou conclusion diagnostique...",
      compteRendu: "Compte rendu médical",
      placeholderCompteRendu: "Compte rendu détaillé, protocole...",
      dateSuivi: "Date de suivi recommandée",
      dateSuiviAide: "Date indicative pour le suivi. Ne crée pas de rendez-vous et ne bloque aucun créneau.",
      enregistrement: "Enregistrement...",
      validerTerminer: "Valider et Terminer le RDV",
      enregistrer: "Enregistrer",
      motifModification: "Motif obligatoire de la modification *",
      justification: "Une justification obligatoire est requise pour conserver la traçabilité de cette modification dans le dossier médical.",
      placeholderCorrection: "Ex: Précision diagnostique après bilan radiologique...",
      motif: "Motif *",
      motifTitre: "Motif",
      detail: {
        modifierTitre: "Modifier la consultation",
        titre: "Consultation médicale",
        consultationDu: "Consultation du",
        dateSuivi: "Date de suivi recommandée :",
        aucuneObservation: "Aucune observation renseignée",
        nonRenseigne: "Non renseigné",
        aucunCompteRendu: "Aucun compte rendu rédigé",
        historique: "Historique des corrections & Audit",
        modifiePar: "Modifié par",
        motif: "Motif :",
        champsModifies: "Champs modifiés :",
        registreOrdonnances: "Registre des ordonnances →",
        registreExamens: "Registre des examens →",
        modifier: "Modifier",
      },
      origine: {
        titre: "Consultation d'origine",
        sousTitre: "Dossier de référence pour la visite de suivi gratuite",
        chargement: "Chargement de la consultation d'origine…",
        medecinOrigine: "Médecin d'origine :",
        dateConsultation: "Date consultation :",
        statutPaiement: "Statut paiement initial :",
        paye: "Payé",
        nonRenseigne: "Non renseigné",
        observations: "Observations",
        compteRendu: "Compte-rendu",
        ordonnancesDelivrees: "Ordonnances délivrées lors de la consultation d'origine",
        aucuneOrdonnance: "Aucune ordonnance rédigée lors de cette consultation.",
        ordonnanceNo: "Ordonnance n°",
        medicaments: "Médicaments :",
        posologie: "Posologie :",
        duree: "Durée :",
        indisponible: "Détails de consultation indisponibles.",
      },
      prescriptions: {
        ordonnances: "Ordonnances et Prescriptions",
        gererOrdonnances: "Gérer dans Ordonnances",
        ouvrirOrdonnances: "Ouvrir dans Ordonnances →",
        aucuneOrdonnance: "Aucune ordonnance n'a été délivrée lors de cette consultation.",
        imprimer: "Imprimer",
        prise: "Prise :",
        frequence: "Fréquence :",
        voie: "Voie :",
        aucunMedicament: "Aucun médicament spécifié",
        examens: "Demandes d'examens médicaux",
        gererExamens: "Gérer dans Examens",
        ouvrirExamens: "Ouvrir dans Examens →",
        aucunExamen: "Aucune demande d'examens n'a été prescrite lors de cette consultation.",
        demandeNo: "Demande n°",
        renseignements: "Renseignements :",
        prestataireExterne: "Examens réalisés auprès d'un prestataire externe agréé.",
      },
    },
    pages: {
      dashboardTitre: "Tableau de bord",
      consultationsTitre: "Consultations",
      ordonnancesTitre: "Ordonnances",
      examensTitre: "Examens médicaux",
      facturationTitre: "Facturation",
      stocksTitre: "Pharmacie & stocks",
      planningTitre: "Planning des médecins",
      utilisateursTitre: "Utilisateurs",
      auditTitre: "Journal d'audit",
    },
  },
  mg: {
    commun: {
      langue: "Fiteny",
      rechercher: "Hitady",
      reinitialiser: "Averina",
      filtresAvances: "Sivana lalina",
      ajouter: "Hanampy",
      modifier: "Hanova",
      supprimer: "Hamafa",
      annuler: "Hanafoana",
      enregistrer: "Tehirizo",
      fermer: "Hidio",
      actions: "Hetsika",
      chargement: "Eo am-pikarohana...",
      precedent: "Teo aloha",
      suivant: "Manaraka",
      exporterPdf: "Avoaka PDF",
      copier: "Adika",
      copie: "Voakopy",
      envoyer: "Alefa",
      statut: "Sata",
      date: "Daty",
      heure: "Ora",
      patient: "Marary",
      medecin: "Dokotera",
      tous: "Rehetra",
      aucunResultat: "Tsy misy valiny hita",
    },
    nav: {
      appNom: "Fitantanana Marary",
      tableauBord: "Tabilao fanaraha-maso",
      patients: "Ireo marary",
      rendezVous: "Fotoana (RDV)",
      teleconsultations: "Fifandraisana lavitra",
      planning: "Fandaharam-potoana",
      consultations: "Fizahana",
      ordonnances: "Taratasim-panafody",
      examens: "Fitiliana ara-pitsaboana",
      facturation: "Faktiora",
      stocks: "Tahiry fanafody",
      utilisateurs: "Mpampiasa",
      journalAudit: "Firaketana (Audit)",
      deconnexion: "Hivoaka",
      monProfil: "Hijery ny mombamomba ahy",
      roles: {
        ADMIN: "Mpitantana",
        MEDECIN: "Dokotera",
        SECRETAIRE: "Sekretera",
        PATIENT: "Marary",
      },
    },
    auth: {
      titreConnexionPrefix: "Tongasoa",
      titreConnexionAccent: "indray",
      sousTitreConnexion: "Midira mba hitantanana ireo antontan-taratasin'ny marary.",
      nomUtilisateur: "Anaran'ny mpampiasa",
      placeholderUtilisateur: "Ampidiro ny anaran'ny mpampiasa",
      motDePasse: "Teny miafina",
      placeholderMotDePasse: "Ampidiro ny teny miafina",
      motDePasseOublie: "Hadino ny teny miafina ?",
      seConnecter: "Hiditra",
      connexionEnCours: "Eo am-pidirana...",
      erreurReseau: "Tsy afaka mifandray amin'ny mpizara (backend).",
      erreurIdentifiants: "Diso ny solonanarana na ny teny miafina.",
      erreurGenerique: "Nisy olana teo am-pidirana.",
    },
    profil: {
      titre: "Mombamomba ahy",
      sousTitre: "Halalaho ny mombamomba anao sy ny firafitry ny kaontinao",
      chargement: "Eo am-pamakiana ny mombamomba...",
      erreurChargement: "Tsy afaka nakana ny mombamomba anao. Midira indray azafady.",
      carteLangueTitre: "Fitenin'ny rindranasa",
      carteLangueDesc: "Safidio ny fiteny ampiasaina (Frantsay, Malagasy na Anglisy).",
      langueEnregistree: "Voatahiry ny fiteny nofidina.",
    },
    patients: {
      titre: "Fitantanana ny Marary",
      sousTitre: "Jereo, soraty ary havaozy ny antontan-taratasin'ny marary",
      nouveau: "Marary vaovao",
      placeholderRecherche: "Hitady araka ny anarana, fanampin'anarana, finday, mailaka...",
      pathologie: "Aretina / Tantara ara-pahasalamana",
      medecinTraitant: "Dokotera mpitsabo",
      sexe: "Lahy / Vavy",
      groupeSanguin: "Sokajin-dra",
      periodeDu: "Daty nanomboka",
      periodeAu: "Hatramin'ny",
      dossierMedical: "Antontan-taratasy ara-pitsaboana",
    },
    rendezVous: {
      titre: "Fotoana & Fandaharam-potoana",
      sousTitre: "Tantano ny fotoanan'ny marary sy ny fandaharan'ny dokotera",
      nouveau: "Fotoana vaovao",
      rappels24h: "Fampahatsiahivana 24h",
      envoiEnCours: "Mandefa...",
      liste: "Lisitra",
      calendrier: "Kalandrie",
      rappel: "Hampahatsiahy",
      rappele: "Voa-rappel",
      teleconsultation: "Lavitra (Visio)",
      cabinet: "Eto amin'ny toeram-pitsaboana",
    },
    teleconsultations: {
      titre: "Fizahana lavitra (Visio)",
      sousTitre: "Fifandraisana ara-pitsaboana lavitra amin'ny alalan'ny horonan-tsary",
      nouvelleSeance: "Fizahana lavitra vaovao",
      rejoindreSalle: "Hanokatra ny efitrano",
      demarrer: "Hanomboka",
      terminer: "Hamita",
      annuler: "Hanafoana",
      copierLienPatient: "Adika ny rohy ho an'ny marary",
      lienCopie: "Voakopy ny rohy",
      envoyerInvitation: "Handefa rohy amin'ny mailaka",
      ouvrirOnglet: "Sokafy amin'ny pejy vaovao",
      quitterSalle: "Hidio ny efitrano",
      notesSeance: "Fanamarihana mandritra ny fizahana",
      enregistrerNotes: "Tehirizo ny fanamarihana",
      aucuneSeance: "Tsy misy fizahana lavitra voasoratra",
      statuts: {
        PLANIFIEE: "Voalahatra",
        EN_COURS: "Mandeha",
        TERMINEE: "Vita",
        ANNULEE: "Nofoanana",
      },
      publicTitre: "Efitrano fizahana lavitra",
      publicSousTitre: "Hiditra amin'ny fifandraisana horonan-tsary miaraka amin'ny dokotera ianao.",
      publicRejoindreBouton: "Hiditra amin'ny visio",
      publicInvalide: "Tsy hita na lany daty ny rohy.",
      publicTerminee: "Efa vita na nofoanana ity fizahana lavitra ity.",
      selectionnerRdv: "Misafidiana fotoana", aucunRdvEligible: "Tsy misy fotoana azo anaovana fizahana lavitra.",
      chargement: "Eo am-pamakiana ny fizahana…", erreurChargement: "Tsy voavaky ny fizahana lavitra.",
      erreurCreation: "Tsy voalahatra ny fizahana lavitra.", creationReussie: "Voalahatra ny fizahana lavitra.",
      demarrageErreur: "Tsy natomboka ny fizahana.", finErreur: "Tsy vita ny fizahana.",
      annulationConfirmee: "Nofoanana ny fizahana lavitra.", notesEnregistrees: "Voatahiry ny fanamarihana.",
      patient: "Marary", medecin: "Dokotera", date: "Daty sy ora", enAttenteActivation: "Hiseho ny efitrano rehefa atomboky ny dokotera ny fizahana.", actualiser: "Havaozy", videoError: "Tsy misy ny efitrano vidéo. Andramo indray na antsoy ny toeram-pitsaboana.",
    },
    dashboard: {
      chargement: "Eo am-pamohana ny tabilao...",
      salutation: "Manao ahoana",
      titreAdmin: "Tabilao ho an'ny mpitantana",
      roleMedecin: "Dokotera mpitsabo",
      actualiser: "Havaozy",
      actualiserTitle: "Havaozy ny angona",
      presenceConfirmee: "Voamarina ny fahatongavan'ny marary ary tafiditra ao amin'ny filaharana izy.",
      presenceErreur: "Tsy voamarina ny fahatongavana.",
      secretaire: {
        patients: "Marary voasoratra", nouveauxPatients: "Marary vaovao androany", rdvJour: "Fotoana androany",
        salleAttente: "Miandry fizahana", rdvConfirmer: "Hamarina", consultationsJour: "Fizahana androany",
        facturesEmises: "Faktiora navoaka", encaisseJour: "Vola voaray androany",
      },
      medecin: {
        rdvJour: "Fotoana androany", enAttente: "Miandry", consultesJour: "Nojerena androany",
        totalActes: "Fizahana rehetra", suivisRecommandes: "Fanaraha-maso ilaina", suivisAVenir: "Fanaraha-maso ho avy",
      },
      admin: {
        patients: "Marary voasoratra", consultations: "Fizahana rehetra", recettes: "Vola voaray",
        resteRecouvrer: "Vola mbola horaisina", tauxRecouvrement: "Tahan'ny vola voaray", totalRdv: "Fotoana rehetra",
        facturesImpayees: "Faktiora tsy voaloa", medecinsPresents: "Dokotera tonga androany",
      },
    },
    stocks: {
      titre: "Fivarotana fanafody sy tahiry", sousTitre: "Mihena ny tahiry rehefa voaloa ny faktioran'ny fanafody.",
      nouveauMedicament: "Fanafody vaovao", recherchePlaceholder: "Mitady fanafody…", commander: "Hanafatra",
      actif: "Miasa", modifie: "Novana ny fanafody.", ajoute: "Nampidirina tao amin'ny tahiry ny fanafody.",
      erreurEnregistrer: "Tsy voatahiry ny fanafody.", entreeEnregistree: "Voaray ny entana.", inventaireEnregistre: "Voatahiry ny fanisana.",
      erreurMouvement: "Tsy voatahiry ny hetsika.", medicament: "Fanafody", prixUnitaire: "Vidiny isanisany", enStock: "Ao anaty tahiry",
      seuil: "Fetra", actions: "Hetsika", chargement: "Eo am-pamakiana ny tahiry…", aucunMedicament: "Tsy nahitana fanafody.",
      desactive: "tsy miasa", rupture: "lany", aCommander: "hanafatra", reception: "Fandraisana entana", ajustement: "Fanisana / fanitsiana",
      historique: "Tantaran'ny hetsika", nouveau: "Fanafody vaovao", modifierMedicament: "Hanova fanafody", nom: "Anarana",
      placeholderNom: "Ohatra: Amoxicilline", dosage: "Fatra", placeholderDosage: "Ohatra: 500 mg", forme: "Endrika", unite: "Fandrefesana", placeholderUnite: "boaty, tavoahangy, fantsona…", seuilAlerte: "Fetra fampitandremana", stockInitial: "Tahiry voalohany",
      proposeMedecins: "Aseho amin'ny dokotera", stockExplainer: "Tsy ovaina eto ny habetsahan'ny tahiry: ampiasao ny fandraisana na fanisana mba hitahirizana ny tantara.",
      annuler: "Hanafoana", enregistrer: "Tehirizo", enregistrerEnCours: "Eo am-pitahirizana…", receptionTitre: "Fandraisana entana",
      inventaireTitre: "Fanisana / fanitsiana", quantiteRecue: "Habetsahana voaray", quantiteComptee: "Habetsahana voaisa",
      motif: "Antony", motifLivraison: "Ohatra: Entana avy amin'ny mpamatsy", motifInventaire: "Ohatra: Fanisana isam-bolana, fanafody lany daty",
      valider: "Hamarino", historiqueTitre: "Tantara", aucunMouvement: "Tsy mbola misy hetsika.", date: "Daty", type: "Karazana",
      variation: "Fiovana", stock: "Tahiry", motifAuteur: "Antony / mpanoratra", par: "nataon'i", entree: "Fidirana", sortie: "Fivoahana",
    },
    consultations: {
      titre: "Fizahana ara-pitsaboana", dossiers: "rakitra", sousTitre: "Firaketana ara-pitsaboana, mari-pahasalamana, fitiliana ary fanaraha-maso",
      recherchePlaceholder: "Mitady araka ny anaran'ny marary, antony, na fitiliana...", du: "Manomboka:", au: "Hatramin'ny:", reinitialiserFiltres: "Averina ny sivana",
      registre: "Firaketana ny fizahana", page: "Pejy", sur: "amin'ny", resultat: "valiny", resultats: "valiny",
      chargement: "Eo am-pamakiana ny rakitra ara-pitsaboana…", patienter: "Miandrasa kely azafady", aucune: "Tsy nahitana fizahana",
      aucunResultat: "Tsy misy rakitra mifanaraka amin'ny fikarohana.", aucunResultatDescription: "Andramo averina ny sivana.",
      effacerFiltres: "Fafao ny sivana", dateHeure: "Daty sy ora", patient: "Marary", medecin: "Dokotera", motifDiagnostic: "Antony sy fitiliana",
      indicateurs: "Mari-pahasalamana", paiement: "Fandoavana", action: "Hetsika", sansContact: "Tsy misy laharana na mailaka",
      motifNonPrecise: "Tsy voalaza ny antony", diagnostic: "Fitiliana:", enAttente: "Miandry", constantes: "Mari-pahasalamana",
      sansConstantes: "Tsy misy mari-pahasalamana", suiviPrevu: "Fanaraha-maso voalahatra", paye: "Voaloa", impaye: "Tsy voaloa",
      gratuit: "Maimaim-poana", consulter: "Hijery", consultation: "fizahana", consultations: "fizahana", precedent: "Teo aloha", suivant: "Manaraka",
      suiviGratuit: "Fanaraha-maso maimaim-poana", ans: "taona", neLe: "Teraka ny", modifierConsultation: "Hanova ity fizahana ity",
      fermerDossier: "Hidio ny rakitra", modificationReglementee: "Fanovana voafehy ny rakitra ara-pitsaboana", motifConsultation: "Antony nanaovana fizahana",
      diagnosticLabel: "Fitiliana", observationsCliniques: "Fanamarihana ara-pahasalamana", compteRenduMedical: "Tatitra ara-pitsaboana",
    },
    facturation: {
      titre: "Faktiora sy fandoavana", sousTitre: "Fanaraha-maso ny fandoavana, fandraisana vola ary fanontana tapakila",
      nouvelleFacture: "Faktiora vaovao", factureEnregistree: "Voatahiry ny faktiora.", erreurCreation: "Nisy olana tamin'ny famoronana faktiora.",
      factureEncaissee: "Voaray ny vola.", erreurEncaissement: "Tsy voaray ny vola.", rendezVousConfirme: "Voamarina ny fotoana mifandray amin'ity faktiora ity.",
      recherchePlaceholder: "Mitady araka ny marary na fanazavana...", type: "Karazana:", tousTypes: "Karazana rehetra", consultation: "Fizahana",
      medicaments: "Fanafody", statut: "Sata:", tousStatuts: "Sata rehetra", impayee: "Tsy voaloa", payee: "Voaloa", annulee: "Nofoanana",
      registre: "Firaketana faktiora", chargement: "Eo am-pamakiana ny faktiora...", aucune: "Tsy nahitana faktiora.", modifierFiltres: "Ovay ny sivana fikarohana.",
      referenceDate: "Laharana sy daty", patient: "Marary", designation: "Fanazavana", montant: "Vola", action: "Hetsika", encaisser: "Handray vola", recu: "Tapakila",
      patientSelectionner: "Misafidiana marary", attacherRdv: "Ampifandraiso amin'ny fotoana voalahatra", liaisonAutomatique: "Ampifandraisina ho azy rehefa voaloa",
      rdvConfirmePaiement: "Ho hamarinina ho azy rehefa voaloa ity faktiora ity ny fotoana voafidy.", typePrestation: "Karazana tolotra",
      consultationMedicale: "Fizahana ara-pitsaboana", designationConsultationDefaut: "Saram-pizahana", designationMotif: "Fanazavana / antony", placeholderDesignation: "Ohatra: Saram-pizahana, asa ara-pitsaboana...",
      montantTotal: "Vola rehetra (Ar)", tarifStandard: "Saram-pizahana mahazatra: 20 000 Ar", annulerAction: "Hanafoana", creation: "Eo am-pamoronana...", creerFacture: "Hamorona faktiora",
    },
    audit: {
      accesRestreint: "Fidirana voafetra",
      reserveAdmin: "Ny mpitantana ny rafitra ihany no afaka mijery ny firaketana.",
      retourPatients: "Hiverina any amin'ny marary",
      rubrique: "Fitantanana sy fiarovana",
      entrees: "firaketana",
      description: "Iza no nijery, namorona, nanova na namafa inona, oviana ary avy amin'ny adiresy inona. Tsy azo ovaina ireo firaketana.",
      actualiser: "Havaozina",
      recherchePlaceholder: "Mpampiasa, adiresin'ny API, IP...",
      du: "Nanomboka ny",
      au: "ka hatramin'ny",
      echecsSeulement: "Ireo nolavina sy diso ihany",
      filtres: {
        tous: "Hetsika rehetra",
        CONNEXION: "Fidirana",
        ECHEC_CONNEXION: "Fidirana tsy nahomby",
        MOT_DE_PASSE: "Tenimiafina hadino",
        CONSULTATION: "Fijerena antontan-taratasy",
        CREATION: "Famoronana",
        MODIFICATION: "Fanovana",
        SUPPRESSION: "Famafana",
      },
      actions: {
        CONNEXION: "Fidirana",
        ECHEC_CONNEXION: "Fidirana tsy nahomby",
        MOT_DE_PASSE: "Tenimiafina hadino",
        CONSULTATION: "Fijerena",
        CREATION: "Famoronana",
        MODIFICATION: "Fanovana",
        SUPPRESSION: "Famafana",
      },
      colUtilisateur: "Mpampiasa",
      colAction: "Hetsika",
      colRessource: "Loharano",
      colResultat: "Vokatra",
      colIp: "Adiresy IP",
      chargement: "Mampiditra ny firaketana…",
      erreur: "Tsy voasokatra ny firaketana (hamarino ireo daty nampidirina).",
      aucune: "Tsy misy firaketana",
      modifierCriteres: "Ovay ny fepetra fikarohana.",
      anonyme: "tsy fantatra",
      reussie: "Nahomby",
      refusee: "Nolavina",
      page: "Pejy",
    },
    planning: {
      sousTitre: "Ora fizahana, fiambenana ary tsy fahatongavana : jerena ho azy rehefa maka fotoana.",
      medecin: "Dokotera",
      absentAujourdhui: "tsy eo anio",
      lectureSeule: "(vakiana fotsiny : ny sekretera no mitantana ny fandaharana)",
      aucunMedecin: "Tsy misy dokotera voasoratra.",
      chargement: "Mampiditra…",
      jours: ["Alatsinainy", "Talata", "Alarobia", "Alakamisy", "Zoma", "Asabotsy", "Alahady"],
      du: "Nanomboka ny",
      auInclus: "Hatramin'ny (tafiditra)",
      le: "Ny",
      de: "Manomboka",
      a: "Ka hatramin'ny",
      lendemain: "(ampitso)",
      motifFacultatif: "Antony (tsy voatery)",
      type: "Karazany",
      supprimer: "Fafana",
      typesAbsence: {
        CONGE: "Fialan-tsasatra",
        FORMATION: "Fiofanana",
        MALADIE: "Aretina",
        AUTRE: "Hafa",
      },
      horaires: {
        titre: "Ora fizahana",
        aucunePlage: "Tsy misy ora voafaritra : azo atao amin'ny ora rehetra ny fotoana.",
        seulementPlages: "Amin'ireo ora ireo ihany no azo anaovana fotoana.",
        pasDeConsultation: "Tsy misy fizahana",
        jour: "Andro",
        ajouter: "Hampiditra ora",
        ajoutee: "Voampiditra ny ora.",
        erreurAjout: "Tsy voampiditra ny ora.",
        erreurSuppression: "Tsy voafafa ny ora.",
      },
      absences: {
        titre: "Tsy fahatongavana voalahatra",
        aucune: "Tsy misy tsy fahatongavana ho avy.",
        rdvConcernes: "Fotoana {n} voakasika",
        supprimer: "Fafana ny tsy fahatongavana",
        placeholderMotif: "Ohatra : kongresin'ny kardiolojia",
        declarer: "Ambara ny tsy fahatongavana",
        enregistree: "Voatahiry ny tsy fahatongavana.",
        enregistreeRdv: "Voatahiry ny tsy fahatongavana. Fotoana {n} tokony hafindra na hahemotra.",
        erreurAjout: "Tsy voatahiry ny tsy fahatongavana.",
        erreurSuppression: "Tsy voafafa ny tsy fahatongavana.",
      },
      gardes: {
        titre: "Fiambenana",
        description: "Alina, faran'ny herinandro, andro firavoravoana : ankoatra ny ora mahazatra. Dokotera maromaro no afaka miambina miaraka.",
        aucune: "Tsy misy fiambenana ho avy.",
        supprimer: "Fafana ny fiambenana",
        placeholderMotif: "Ohatra : fiambenana alina, faran'ny herinandro",
        ajouter: "Hampiditra fiambenana",
        enregistree: "Voatahiry ny fiambenana : azo anaovana fotoana amin'io ora io.",
        erreurAjout: "Tsy voatahiry ny fiambenana.",
        erreurSuppression: "Tsy voafafa ny fiambenana.",
        enCours: "Miambina amin'izao fotoana izao",
      },
      reaffectation: {
        titre: "Fotoana tokony hafindra",
        description: "Fotoana ho avy izay tsy eo ny dokotera na ivelan'ny orany. Mifidiana mpisolo malalaka amin'io ora io (✓ = sampana mitovy), na ahemory ny fotoana.",
        aucun: "Tsy misy fotoana tokony hafindra.",
        colMedecinPrevu: "Dokotera voalahatra",
        colRemplacement: "Fisoloana",
        choisir: "Mifidiana mpisolo",
        aucunDisponible: "Tsy misy dokotera malalaka",
        reaffecter: "Afindra",
        ouDecaler: "na ahemory",
        confie: "Ny fotoanan'i {patient} dia nankinina tamin'i {medecin}.",
        erreur: "Tsy voafindra io fotoana io.",
      },
    },
    utilisateurs: {
      reserveAdmin: "Ny mpitantana ny rafitra ihany no afaka mampiasa ity fitantanana kaonty ity.",
      titre: "Fitantanana ny kaontin'ny mpampiasa",
      comptes: "kaonty",
      sousTitre: "Mamorona fidirana, omeo andraikitra ary tantano ny fahazoan-dàlan'ny mpiasa.",
      nouvelUtilisateur: "Mpampiasa vaovao",
      roles: {
        ADMIN: "Mpitantana",
        MEDECIN: "Dokotera",
        SECRETAIRE: "Sekretera",
        PATIENT: "Marary",
      },
      stats: {
        total: "Totaliny",
        comptesEnregistres: "Kaonty voasoratra",
        medecins: "Dokotera",
        corpsMedical: "Mpitsabo",
        secretaires: "Sekretera",
        accueil: "Fandraisana",
        admins: "Mpitantana",
        accesComplet: "Fidirana feno",
        actifs: "Mavitrika",
        inactifs: "tsy mavitrika",
        operationnels: "Kaonty miasa",
      },
      filtres: {
        recherche: "Hikaroka amin'ny anarana, fanampin'anarana, mailaka, anarana fidirana...",
        tousRoles: "Andraikitra rehetra",
        tousStatuts: "Sata rehetra",
        actifsSeulement: "Ireo mavitrika ihany",
        inactifsSeulement: "Ireo tsy mavitrika ihany",
      },
      table: {
        utilisateur: "Mpampiasa",
        role: "Andraikitra",
        coordonnees: "Fifandraisana",
        creeLe: "Noforonina ny",
        chargement: "Mampiditra ny mpampiasa…",
        aucun: "Tsy nahitana mpampiasa",
        aucunAide: "Ovay ny fepetra fikarohana na ampidiro mpampiasa vaovao.",
        nomNonRenseigne: "Tsy misy anarana",
        vous: "Ianao",
        nonRenseigne: "Tsy voafeno",
        actif: "Mavitrika",
        suspendu: "Naato",
        modifier: "Hanova ny mpampiasa",
        pasDesactiverSoi: "Tsy afaka manajanona ny kaontinao manokana ianao",
        suspendre: "Hampiato ny kaonty",
        activer: "Hampandeha ny kaonty",
        pasSupprimerSoi: "Tsy afaka mamafa ny kaontinao manokana ianao",
        supprimer: "Hamafa ny kaonty",
      },
      form: {
        creerTitre: "Hamorona mpampiasa",
        creerSousTitre: "Farito ny fidirana sy ny andraikitry ny mpiasa vaovao",
        roleAcces: "Andraikitra sy haavon'ny fidirana *",
        medecinDesc: "Fizahana, taratasim-panafody",
        secretaireDesc: "Marary, fotoana",
        adminDesc: "Fitantanana feno sy kaonty",
        identifiant: "Anarana fidirana *",
        emailObligatoire: "Adiresy mailaka *",
        email: "Adiresy mailaka",
        prenom: "Fanampin'anarana",
        nom: "Anarana",
        telephone: "Finday ho an'ny asa",
        specialite: "Sampana",
        placeholderSpecialite: "ohatra : Fitsaboana ankapobeny",
        numeroOrdre: "Laharana amin'ny Holafitra",
        placeholderNumeroOrdre: "Fisoratana ao amin'ny Holafitry ny Dokotera",
        motDePasse: "Tenimiafina voalohany *",
        genererMotDePasse: "Hamorona tenimiafina matanjaka",
        copie: "Voadika !",
        placeholderMotDePasse: "Tenimiafina na noforonina ho azy",
        copierMotDePasse: "Hadika ny tenimiafina",
        activerImmediatement: "Hampandeha avy hatrany ny kaonty",
        creationEnCours: "Eo am-pamoronana…",
        creerCompte: "Hamorona ny kaonty",
        modifierTitre: "Hanova ny mpampiasa",
        modifierSousTitre: "Havaozy ny andraikitra sy ny mombamomba ny mpampiasa",
        roleMetier: "Andraikitra",
        fixeCreation: "Voafaritra tamin'ny famoronana",
        roleActuel: "Andraikitry ny mpampiasa amin'izao",
        roleNonModifiable: "Tsy azo ovaina ny andraikitra",
        compteActif: "Kaonty mavitrika",
        enregistrement: "Eo am-pitahirizana…",
        sauvegarder: "Tehirizo",
      },
      suppression: {
        titre: "Hamafa ny mpampiasa ?",
        irreversible: "Tsy azo averina io hetsika io",
        confirmation: "Tena hamafa tanteraka ny kaontin'i",
        revocation: "Hofoanana avy hatrany ny fahazoan-dàlana rehetra mifandraika amin'ity kaonty ity.",
        enCours: "Eo am-pamafana…",
        definitivement: "Fafana tanteraka",
      },
      messages: {
        cree: "Voaforona soa aman-tsara ny mpampiasa.",
        erreurCreation: "Nisy olana tamin'ny famoronana ny mpampiasa.",
        misAJour: "Voavao ny mombamomba.",
        erreurModification: "Nisy olana tamin'ny fanovana.",
        compteActive: "Mandeha ny kaonty.",
        compteDesactive: "Naato ny kaonty.",
        erreurStatut: "Tsy voaova ny sata.",
        supprime: "Voafafa ny kaontin'ny mpampiasa.",
        erreurSuppression: "Tsy voafafa io kaonty io.",
      },
    },
    ordonnances: {
      titre: "Taratasim-panafody",
      sousTitre: "Fanafody voasoratra azo antoka, andalana voalamina, firaketana ny fanovana ary fanontana A4",
      creer: "Hamorona taratasim-panafody",
      ans: "taona",
      recherche: "Hikaroka amin'ny laharana, marary, fanafody...",
      statutLabel: "Sata :",
      statuts: {
        ALL: "Rehetra",
        ACTIVE: "Mbola manan-kery",
        MODIFIEE: "Novaina",
        ANNULEE: "Nofoanana",
      },
      table: {
        registre: "Firaketana ofisialin'ny taratasim-panafody",
        nombre: "taratasim-panafody",
        chargement: "Mampiditra ny taratasim-panafody...",
        aucune: "Tsy nahitana taratasim-panafody",
        aucuneAide: "Hiseho eto ireo taratasim-panafody nosoratana nandritra ny fizahana.",
        numero: "Laharana",
        prescripteur: "Dokotera nanoratra",
        prescription: "Fanafody",
        autres: "hafa",
        masquerDetails: "Afeno ny antsipiriany",
        voirLignes: "Jereo ny antsipiriany",
        imprimer: "Atontà ny taratasim-panafody A4",
        historique: "Jereo ny tantaran'ny fanovana",
        corriger: "Ahitsio ny taratasim-panafody",
        annuler: "Foano tanteraka ny taratasim-panafody",
      },
      lignes: {
        titreDefaut: "Fanafody voasoratra",
        titreCorrection: "Andalana fanafody",
        ajouter: "Hampiditra fanafody",
        ajouterAutre: "Hampiditra fanafody hafa",
        numero: "Fanafody faha-",
        supprimer: "Fafana",
        medicament: "Fanafody *",
        dosage: "Fatra / Hamafiny",
        placeholderDosage: "Ohatra : 500 mg, 1 g",
        quantite: "Isa omena",
        delivreCabinet: "Omen'ny toeram-pitsaboana",
        enStock: "ao anaty tahiry",
        stockInsuffisant: "tsy ampy ny tahiry",
        forme: "Endrika",
        doseParPrise: "Fatra isaky ny mihinana",
        placeholderDose: "Ohatra : 1 pilina, 1 sotro",
        voie: "Fomba fampidirana",
        frequence: "Impiry / Fihinanana *",
        placeholderFrequence: "Ohatra : in-telo isan'andro, maraina sy hariva",
        duree: "Faharetany *",
        placeholderDuree: "Ohatra : 7 andro, 1 volana",
        instructions: "Toromarika manokana",
        placeholderInstructions: "Ohatra : Hanina eo am-pisakafoana, ahetsiketsiho tsara alohan'ny hampiasana",
        voies: {
          ORALE: "Atelina",
          SUBLINGUALE: "Ambanin'ny lela",
          INJECTABLE_IV: "Tsindrona amin'ny lalan-dra",
          INJECTABLE_IM: "Tsindrona amin'ny hozatra",
          INJECTABLE_SC: "Tsindrona ambanin'ny hoditra",
          CUTANEE: "Hosorana amin'ny hoditra",
          INHALATION: "Fofonaina",
          OCULAIRE: "Amin'ny maso",
          AURICULAIRE: "Amin'ny sofina",
          NASALE: "Amin'ny orona",
          RECTALE: "Amin'ny fivalanana",
          AUTRE: "Hafa",
        },
      },
      combobox: {
        placeholder: "Soraty ny anarana, ohatra : Amoxicilline",
        cabinet: "Toeram-pitsaboana",
        rupture: "lany",
        utiliser: "Ampiasao « {nom} » (fivarotam-panafody any ivelany)",
      },
      creation: {
        consultation: "Fizahana *",
        selectionner: "Mifidiana fizahana...",
        consultationDefaut: "Fizahana",
        generation: "Eo am-pamoronana...",
        valider: "Ekeo ny taratasim-panafody",
      },
      correction: {
        titre: "Fanitsiana ny taratasim-panafody",
        patient: "Marary :",
        tracabilite: "Firaketana takian'ny lalàna",
        explication: "Araka ny fepetra ara-pitsaboana, ny fanovana rehetra amin'ny taratasim-panafody voamarina dia tsy maintsy hazavaina ary hosoratana ao amin'ny tantaran'ny fanovana.",
        motif: "Antony ara-pitsaboana amin'ny fanitsiana *",
        placeholderMotif: "Ohatra : Fanoloana noho ny tsy fandeferan'ny vavony, fanitsiana ny fatra...",
        enregistrement: "Eo am-pitahirizana...",
        enregistrer: "Tehirizo ny fanitsiana",
      },
      annulation: {
        titre: "Foano ny taratasim-panafody",
        explication: "Ho voamarika ho nofoanana ny taratasim-panafody. Tsy maintsy soratana ny antony.",
        motif: "Antony anafoanana *",
        placeholderMotif: "Ohatra : Diso ny fitiliana, nosoloana fitsaboana hafa...",
        retour: "Hiverina",
        enCours: "Eo am-panafoanana...",
        confirmer: "Hamafiso ny fanafoanana",
      },
      historique: {
        titre: "Tantaran'ny fanovana",
        sousTitre: "Firaketana feno ny fanitsiana natao",
        motif: "Antony :",
        initiale: "Fanafody tany am-boalohany :",
        nouvelle: "Fanafody vaovao :",
      },
      messages: {
        cree: "Voasoratra sy voatahiry soa aman-tsara ny taratasim-panafody.",
        erreurCreation: "Nisy olana tamin'ny famoronana ny taratasim-panafody.",
        corrigee: "Voahitsy ny taratasim-panafody. Voavao ny tantaran'ny fanovana.",
        erreurModification: "Nisy olana tamin'ny fanovana ny taratasim-panafody.",
        annulee: "Nofoanana tanteraka ny taratasim-panafody.",
        erreurAnnulation: "Nisy olana tamin'ny fanafoanana ny taratasim-panafody.",
      },
    },
    examens: {
      titre: "Fangatahana fitiliana ara-pitsaboana sy laboratoara",
      sousTitre: "Fanoratana sy fanarahana ny fitiliana biolojika sy radiolojika.",
      sansFacturation: "Tsy misy faktiora anatiny",
      prescrire: "Hanoratra fitiliana",
      ans: "taona",
      praticien: "Mpitsabo",
      categories: {
        BIOLOGIE: "Biolojia",
        IMAGERIE: "Sary ara-pitsaboana",
        AUTRE: "Fitiliana hafa",
      },
      categoriesLongues: {
        BIOLOGIE: "Fitiliana biolojika / Laboratoara",
        IMAGERIE: "Sary ara-pitsaboana / Radiolojia",
        AUTRE: "Fitiliana hafa",
      },
      statuts: {
        ACTIVE: "Manan-kery",
        MODIFIEE: "Novaina",
        ANNULEE: "Nofoanana",
      },
      filtres: {
        toutes: "Rehetra",
        laboratoire: "Laboratoara sy biolojia",
        radiologie: "Radiolojia",
        autres: "Hafa",
        reinitialiser: "Averina daholo ny fepetra",
        effacer: "Fafana",
        recherche: "Hikaroka amin'ny laharana, marary, dokotera, fitiliana...",
        tous: "Rehetra",
        actives: "Manan-kery",
        modifiees: "Novaina",
        annulees: "Nofoanana",
      },
      table: {
        titreBio: "Fitiliana laboratoara voasoratra",
        titreImg: "Fitiliana radiolojika voasoratra",
        titreAutre: "Fitiliana ara-pitsaboana hafa",
        titreTous: "Firaketana ny fangatahana fitiliana",
        aide: "Tsindrio ny andalana iray hijerena ny antsipiriany sy ny toromarika",
        chargement: "Mampiditra ny fangatahana fitiliana...",
        aucuneBio: "Tsy nahitana fitiliana laboratoara",
        aucune: "Tsy nahitana fangatahana fitiliana",
        aucunResultatFiltres: "Tsy misy vokatra mifanaraka amin'ny sivana. Andramo halalahina ny fepetra.",
        aucunePrescription: "Mbola tsy nisy fitiliana voasoratra.",
        effacerFiltres: "Fafana ny sivana",
        numero: "Laharana",
        prescripteur: "Dokotera nanoratra",
        analysesPrescrites: "Fitiliana voasoratra",
        examensPrescrits: "Fitiliana voasoratra",
        autres: "hafa",
        aucunExamen: "Tsy misy fitiliana",
        apercu: "Topimaso ofisialin'ny fangatahana",
        imprimer: "Atontà ny fangatahana",
        audit: "Tantaran'ny fanovana ara-dalàna",
        modifier: "Ovay miaraka amin'ny antony tsy maintsy omena",
        annuler: "Foano ny fangatahana",
      },
      detail: {
        titre: "Antsipirian'ny fangatahana",
        consultation: "Fizahana",
        patient: "Marary :",
        delivreePar: "Navoakan'i",
        le: "ny",
        apercu: "Topimaso ofisialy",
        imprimer: "Atontà A4",
        renseignements: "Mombamomba ara-pitsaboana sy ny toe-javatra",
        precautions: "Fitandremana :",
        aucuneInstruction: "Tsy misy toromarika manokana",
      },
      lignes: {
        titre: "Fitiliana voasoratra",
        ajouter: "Hampiditra fitiliana",
        numero: "Fitiliana faha-",
        supprimerLigne: "Fafao ity andalana ity",
        supprimer: "Fafana",
        nom: "Anaran'ny fitiliana *",
        placeholderNom: "Ohatra : NFS + CRP, Sarin'ny havokavoka...",
        categorie: "Sokajy *",
        instructions: "Toromarika / Fitandremana",
        placeholderInstructions: "Ohatra : Tsy mbola misakafo maraina, feno ny tatavia, avy eo anoloana sy amin'ny ilany...",
      },
      creation: {
        titre: "Fangatahana fitiliana vaovao",
        consultation: "Fizahana *",
        selectionner: "-- Mifidiana fizahana nataon'ny marary --",
        consultationDefaut: "Fizahana",
        consultationDu: "Fizahana ny",
        renseignements: "Mombamomba ara-pitsaboana",
        placeholderRenseignements: "Ohatra : Fitiliana alohan'ny fandidiana, ahiana ho aretin'ny havokavoka, tazo tsy fantatra antony...",
        enCours: "Eo am-pamoronana...",
        valider: "Ekeo ny fanoratana",
      },
      modification: {
        titre: "Ovay ny fangatahana",
        motif: "Antony tsy maintsy omena amin'ny fanovana *",
        placeholderMotif: "Ohatra : Fanazavana ny sary radiolojika, fanampiana fitiliana fanampiny...",
        enCours: "Eo am-panovana...",
        valider: "Ekeo ny fanovana",
      },
      annulation: {
        titre: "Foano ny fangatahana",
        explication: "Tsy azo averina ny fanafoanana. Miaro ny maha-feno ara-dalàna ny antontan-taratasin'ny marary izy ary mitahiry ny antony.",
        motif: "Antony tsy maintsy omena amin'ny fanafoanana *",
        placeholderMotif: "Ohatra : Diso toerana, marary naiditra hopitaly, efa natao teo an-toerana ny fitiliana...",
        enCours: "Eo am-panafoanana...",
        confirmer: "Hamafiso ny fanafoanana",
      },
      historique: {
        titre: "Tantaran'ny fanovana — Fangatahana",
        aucune: "Tsy misy fanovana voasoratra ho an'ity fangatahana ity.",
        motif: "Antony voasoratra :",
        anciens: "Fitiliana voasoratra teo aloha :",
      },
      apercu: {
        titre: "Topimaso ofisialy — Fangatahana",
        imprimer: "Atontà amin'ny endrika A4",
      },
      messages: {
        selectionnerConsultation: "Mifidiana fizahana azafady.",
        auMoinsUnExamen: "Ampidiro fitiliana iray farafahakeliny azafady.",
        creee: "Voaforona soa aman-tsara ny fangatahana fitiliana {numero}.",
        erreurCreation: "Nisy olana tamin'ny famoronana ny fangatahana.",
        motifCorrectionObligatoire: "Tsy maintsy omena ny antony fanitsiana.",
        demandeSansExamen: "Tokony hisy fitiliana iray farafahakeliny ny fangatahana.",
        modifiee: "Voaova soa aman-tsara ny fangatahana {numero}.",
        erreurModification: "Nisy olana tamin'ny fanavaozana.",
        motifAnnulationObligatoire: "Tsy maintsy omena ny antony fanafoanana.",
        annulee: "Nofoanana soa aman-tsara ny fangatahana fitiliana {numero}.",
        erreurAnnulation: "Nisy olana tamin'ny fanafoanana.",
      },
    },
    agenda: {
      rappelsTitre: "Handefa fampahatsiahivana amin'ny mailaka ho an'ny fotoana ao anatin'ny 24 ora ho avy",
      statuts: {
        PLANIFIE: "Voalahatra",
        CONFIRME: "Voamarina",
        ANNULE: "Nofoanana",
        NON_VENU: "Tsy tonga",
        TERMINE: "Vita",
      },
      statutSelect: {
        annulerRdv: "Foano ny fotoana",
        patientNonVenu: "Tsy tonga ny marary",
        corrigerConfirme: "Ahitsio : Voamarina",
        retablirPlanifie: "Averina ho Voalahatra",
        confirmAnnuler: "Tena hofoanana ve ity fotoana ity ?",
        confirmNonVenu: "Hamarihina ho tsy tonga ve ny marary ? Hofoanana ny faktiorany tsy voaloa.",
      },
      filtres: {
        recherche: "Hikaroka amin'ny marary, antony...",
        statut: "Sata :",
        tousStatuts: "Sata rehetra",
        medecin: "Dokotera :",
        tousMedecins: "Dokotera rehetra",
        absent: "Tsy eo",
        toutesDates: "Daty rehetra",
        datePrecise: "Daty iray",
        intervalle: "Elanelana",
        debut: "Fiandohana",
        fin: "Fiafarana",
        a: "ka hatramin'ny",
      },
      liste: {
        titre: "Fotoana voalahatra",
        pagination: "Pejy {page} amin'ny {total} (vokatra {n})",
        affichagePage: "Pejy {page} amin'ny {total}",
        chargement: "Mampiditra ny fandaharam-potoana…",
        aucun: "Tsy nahitana fotoana",
        aucunAide: "Ovay ny sivana na mandahara fotoana vaovao.",
        colDateHeure: "Daty sy ora",
        colType: "Karazany",
        colPaiement: "Fandoavana",
        colMotif: "Antony",
      },
      ligne: {
        aucunContact: "Tsy misy fifandraisana",
        medecinAbsent: "Tsy eo ny dokotera",
        suivi: "Fanarahana",
        consultation: "Fizahana",
        voirOrigine: "Jereo ny antsipiriany sy ny taratasim-panafody tamin'ny fizahana voalohany",
        origine: "Fiaviana",
        paye: "Voaloa",
        impaye: "Tsy voaloa",
        gratuit: "Maimaimpoana",
        encaisser: "Handray vola",
        voirConsultation: "Jereo ny fizahana",
        consulter: "Hizaha",
        aucunCourriel: "Tsy misy mailaka voasoratra ho an'ity marary ity",
        rappelDejaEnvoye: "Efa nalefa ny fampahatsiahivana ny {date} (tsindrio raha handefa indray)",
        envoyerRappel: "Handefa fampahatsiahivana amin'ny mailaka ho an'i {email}",
        modifierRdv: "Ovay ny fotoana",
        editer: "Ovay",
        confirmAnnuler: "Tena hofoanana ve ity fotoana ity ? Ho afaka indray ilay ora.",
        annulerRdv: "Foano ny fotoana",
        annuler: "Foano",
        retablirTitre: "Averina ho Voalahatra ny fotoana",
        retablir: "Averina",
        confirmSupprimer: "Tena hofafana tanteraka ve ity fotoana ity ?",
        supprimer: "Fafana tanteraka",
      },
      calendrier: {
        aujourdhui: "Anio",
        vueJour: "Isan'andro",
        vueSemaine: "Isan-kerinandro",
        creneauFixe: "Elanelana aseho 30 min :",
        deuxRdvImpossible: "Fotoana 2 amin'ny ora iray = Tsy azo atao",
        creneau: "Ora",
        absentAujourdhui: "Tsy eo anio",
        conflit: "Fifandonana : tsy azo atao ny fotoana 2 amin'ny ora iray !",
        conflitCourt: "Fifandonana ora !",
        creneauOccupe: "Efa misy fotoana amin'io ora io. Tsy azo andaharana fotoana roa amin'ny ora iray.",
      },
      creneaux: {
        choisir: "Mifidiana dokotera sy daty hijerena ny ora malalaka.",
        recherche: "Mitady ora malalaka…",
        absent: "Tsy eo ny dokotera amin'io andro io ({motif}) : mifidiana daty na dokotera hafa.",
        aucun: "Tsy misy ora malalaka amin'io andro io",
        journeeComplete: " (feno ny andro na tsy misy fizahana)",
        libres: "Ora malalaka {n} mitentina {duree} min",
        horairesNonRenseignes: " (tsy voafaritra ny oran'ny dokotera : 8 ora - 17 ora)",
      },
    },
    agendaForm: {
      creerTitre: "Handahatra fotoana vaovao",
      modifierTitre: "Ovay ny fotoana",
      patient: "Marary *",
      selectionnerPatient: "Mifidiana marary",
      medecin: "Dokotera *",
      selectionnerMedecin: "Mifidiana dokotera",
      absentAujourdhui: "Tsy eo anio",
      absent: "Tsy eo",
      present: "Eo",
      medecinAbsentCreation: "Tsy eo anio ity dokotera ity. Mifidiana daty na dokotera hafa azafady.",
      medecinAbsentModification: "Tsy eo anio ity dokotera ity. Tsy azo afindra amin'ny daty anio.",
      date: "Daty *",
      heure: "Ora *",
      typeVisite: "Karazana fitsidihana *",
      consultation: "Fizahana",
      suivi: "Fanarahana",
      suiviGrise: "Tsy azo safidiana ny Fanarahana : tsy nisy fizahana naloa nataon'ity marary ity tao anatin'ny 15 andro.",
      eligible: "Afaka mahazo fanarahana maimaimpoana ny marary.",
      motifSuivi: "Antony fanarahana",
      placeholderMotifSuivi: "Ohatra : Fanarahana aorian'ny fitsaboana, fivoaran'ny aretina...",
      enregistrement: "Eo am-pitahirizana...",
      confirmer: "Hamafiso ny fotoana",
      modification: "Eo am-panovana...",
      enregistrerModifications: "Tehirizo ny fanovana",
      encaissement: {
        titrePaye: "Voaray ny vola",
        titre: "Fandraisana ny saran'ny fizahana",
        designation: "Fanondroana",
        fraisConsultation: "Saran'ny fizahana",
        montant: "Vola aloa",
        enregistre: "Voatahiry soa aman-tsara ny fandoavana !",
        confirme: "Voamarina izao ny fotoana. Afaka manonta ny rosia ofisialy ho an'ny marary ianao.",
        explication: "Mandoa ny saran'ny fizahana eo amin'ny fandraisana ny marary. Hamafisina ho azy ny fotoana rehefa voaray ny vola.",
        imprimerRecu: "Atontà ny rosia",
        plusTard: "Rahatrizay",
        enCours: "Eo am-pandraisana...",
        maintenant: "Handray vola izao",
      },
      messages: {
        presenceMaj: "Voavao ny sata fahatongavana.",
        erreurPresence: "Nisy olana tamin'ny fanovana ny fahatongavana.",
        paiementEncaisse: "Voaray ny vola. Voamarina ny fotoana.",
        erreurEncaissement: "Nisy olana tamin'ny fandraisana vola.",
        aucuneFacture: "Tsy nahitana faktiora tsy voaloa ho an'ity fotoana ity.",
        erreurFacture: "Nisy olana tamin'ny fakana ny faktiora.",
        planifie: "Voalahatra soa aman-tsara ny fotoana.",
        suiviPlanifie: "Voalahatra ny fotoana fanarahana maimaimpoana.",
        erreurPlanification: "Nisy olana tamin'ny fandaharana.",
        modifie: "Voaova soa aman-tsara ny fotoana.",
        erreurModification: "Nisy olana tamin'ny fanovana.",
        statutMaj: "Voavao ny satan'ny fotoana.",
        transitionInterdite: "Tsy azo atao io fiovan'ny sata io.",
        annule: "Nofoanana ny fotoana. Malalaka indray ilay ora.",
        erreurAnnulation: "Nisy olana tamin'ny fanafoanana.",
        supprime: "Voafafa tanteraka ny fotoana.",
        erreurSuppression: "Nisy olana tamin'ny famafana.",
        rappelEnvoye: "Lasa amin'ny mailaka ny fampahatsiahivana.",
        erreurRappel: "Tsy lasa ny fampahatsiahivana.",
        rappelsGroupes: "Fampahatsiahivana 24 ora : {envoyes} lasa amin'ny {eligibles} mety",
        sansEmail: " ({n} tsy misy mailaka)",
        erreurRappels: "Nisy olana tamin'ny fandefasana ny fampahatsiahivana.",
        consultationEnregistree: "Voatahiry ny fizahana. Vita ny fotoana.",
        erreurConsultation: "Nisy olana tamin'ny fitahirizana ny fizahana.",
        consultationModifiee: "Voaova soa aman-tsara ny fizahana.",
        erreurModifConsultation: "Nisy olana tamin'ny fanovana ny fizahana.",
        erreurOrigine: "Tsy voasokatra ny fizahana voalohany.",
      },
    },
    agendaConsult: {
      rediger: "Hanoratra ny fizahana",
      patient: "Marary :",
      patientTitre: "Marary",
      rdvDu: "Fotoana ny",
      dossierCles: "Antontan-taratasin'ny marary — Mombamomba fototra",
      allergies: "⚠️ Tsy fahazakana fantatra :",
      aucuneAllergie: "Tsy misy tsy fahazakana voalaza",
      antecedents: "📋 Tantaran'aretina :",
      aucunAntecedent: "Tsy misy tantaran'aretina voasoratra",
      motifConsultation: "Antony nanatonana *",
      placeholderMotif: "Ohatra : Fanaintainan-kibo, tazo...",
      constantes: "Famantarana ara-batana",
      imc: "IMC",
      imcCategories: {
        insuffisance: "Mahia loatra",
        normal: "Lanja ara-dalàna",
        surpoids: "Mavesatra loatra",
        obesite: "Matavy loatra",
      },
      temp: "Hafanana (°C)",
      temperature: "Hafanana",
      tension: "Tosidra",
      pouls: "Fitepon'ny fo",
      poulsBpm: "Fitepon'ny fo (bpm)",
      poids: "Lanja",
      poidsKg: "Lanja (kg)",
      taille: "Haavo",
      tailleCm: "Haavo (cm)",
      observations: "Fandinihana ara-pitsaboana",
      placeholderObservations: "Fihainoana, fizahana ara-batana...",
      diagnostic: "Fitiliana *",
      diagnosticTitre: "Fitiliana",
      placeholderDiagnostic: "Vinavina na famaranana ny fitiliana...",
      compteRendu: "Tatitra ara-pitsaboana",
      placeholderCompteRendu: "Tatitra amin'ny antsipiriany, fomba fitsaboana...",
      dateSuivi: "Daty fanarahana atolotra",
      dateSuiviAide: "Daty tondroina ho an'ny fanarahana. Tsy mamorona fotoana ary tsy manakana ora.",
      enregistrement: "Eo am-pitahirizana...",
      validerTerminer: "Ekeo ary vitao ny fotoana",
      enregistrer: "Tehirizo",
      motifModification: "Antony tsy maintsy omena amin'ny fanovana *",
      justification: "Tsy maintsy hazavaina ny fanovana mba hitahiry ny firaketana ao amin'ny antontan-taratasy ara-pitsaboana.",
      placeholderCorrection: "Ohatra : Fanazavana ny fitiliana aorian'ny radiolojia...",
      motif: "Antony *",
      motifTitre: "Antony",
      detail: {
        modifierTitre: "Ovay ny fizahana",
        titre: "Fizahana ara-pitsaboana",
        consultationDu: "Fizahana ny",
        dateSuivi: "Daty fanarahana atolotra :",
        aucuneObservation: "Tsy misy fandinihana voasoratra",
        nonRenseigne: "Tsy voafeno",
        aucunCompteRendu: "Tsy misy tatitra voasoratra",
        historique: "Tantaran'ny fanitsiana",
        modifiePar: "Novain'i",
        motif: "Antony :",
        champsModifies: "Saha novaina :",
        registreOrdonnances: "Firaketana ny taratasim-panafody →",
        registreExamens: "Firaketana ny fitiliana →",
        modifier: "Ovay",
      },
      origine: {
        titre: "Fizahana voalohany",
        sousTitre: "Antontan-taratasy fototra ho an'ny fanarahana maimaimpoana",
        chargement: "Mampiditra ny fizahana voalohany…",
        medecinOrigine: "Dokotera voalohany :",
        dateConsultation: "Daty fizahana :",
        statutPaiement: "Sata fandoavana voalohany :",
        paye: "Voaloa",
        nonRenseigne: "Tsy voafeno",
        observations: "Fandinihana",
        compteRendu: "Tatitra",
        ordonnancesDelivrees: "Taratasim-panafody nomena tamin'ny fizahana voalohany",
        aucuneOrdonnance: "Tsy nisy taratasim-panafody nosoratana tamin'io fizahana io.",
        ordonnanceNo: "Taratasim-panafody faha-",
        medicaments: "Fanafody :",
        posologie: "Fatra :",
        duree: "Faharetany :",
        indisponible: "Tsy misy ny antsipirian'ny fizahana.",
      },
      prescriptions: {
        ordonnances: "Taratasim-panafody",
        gererOrdonnances: "Tantano ao amin'ny Taratasim-panafody",
        ouvrirOrdonnances: "Sokafy ao amin'ny Taratasim-panafody →",
        aucuneOrdonnance: "Tsy nisy taratasim-panafody nomena tamin'io fizahana io.",
        imprimer: "Atonta",
        prise: "Fihinanana :",
        frequence: "Impiry :",
        voie: "Fomba :",
        aucunMedicament: "Tsy misy fanafody voatondro",
        examens: "Fangatahana fitiliana",
        gererExamens: "Tantano ao amin'ny Fitiliana",
        ouvrirExamens: "Sokafy ao amin'ny Fitiliana →",
        aucunExamen: "Tsy nisy fitiliana nosoratana tamin'io fizahana io.",
        demandeNo: "Fangatahana faha-",
        renseignements: "Mombamomba :",
        prestataireExterne: "Atao any amin'ny mpanome tolotra ivelany nekena ny fitiliana.",
      },
    },
    pages: {
      dashboardTitre: "Tabilao fanaraha-maso",
      consultationsTitre: "Fizahana",
      ordonnancesTitre: "Taratasim-panafody",
      examensTitre: "Fitiliana ara-pitsaboana",
      facturationTitre: "Faktiora",
      stocksTitre: "Tahiry fanafody",
      planningTitre: "Fandaharam-potoana",
      utilisateursTitre: "Mpampiasa",
      auditTitre: "Firaketana (Audit)",
    },
  },
  en: {
    commun: {
      langue: "Language",
      rechercher: "Search",
      reinitialiser: "Reset",
      filtresAvances: "Advanced filters",
      ajouter: "Add",
      modifier: "Edit",
      supprimer: "Delete",
      annuler: "Cancel",
      enregistrer: "Save",
      fermer: "Close",
      actions: "Actions",
      chargement: "Loading...",
      precedent: "Previous",
      suivant: "Next",
      exporterPdf: "Export PDF",
      copier: "Copy",
      copie: "Copied",
      envoyer: "Send",
      statut: "Status",
      date: "Date",
      heure: "Time",
      patient: "Patient",
      medecin: "Doctor",
      tous: "All",
      aucunResultat: "No results found",
    },
    nav: {
      appNom: "Patient Care",
      tableauBord: "Dashboard",
      patients: "Patients",
      rendezVous: "Appointments",
      teleconsultations: "Teleconsultation",
      planning: "Doctor schedules",
      consultations: "Consultations",
      ordonnances: "Prescriptions",
      examens: "Medical exams",
      facturation: "Billing",
      stocks: "Pharmacy & stock",
      utilisateurs: "Users",
      journalAudit: "Audit log",
      deconnexion: "Sign out",
      monProfil: "Open my profile",
      roles: {
        ADMIN: "Admin",
        MEDECIN: "Doctor",
        SECRETAIRE: "Secretary",
        PATIENT: "Patient",
      },
    },
    auth: {
      titreConnexionPrefix: "Welcome",
      titreConnexionAccent: "back",
      sousTitreConnexion: "Sign in to access your patient management workspace.",
      nomUtilisateur: "Username",
      placeholderUtilisateur: "Enter your username",
      motDePasse: "Password",
      placeholderMotDePasse: "Enter your password",
      motDePasseOublie: "Forgot password?",
      seConnecter: "Sign in",
      connexionEnCours: "Signing in...",
      erreurReseau: "Unable to reach the server. Please verify the backend is running.",
      erreurIdentifiants: "Invalid credentials or inactive account. Please try again.",
      erreurGenerique: "An unexpected error occurred during sign in.",
    },
    profil: {
      titre: "My profile",
      sousTitre: "Manage your personal details and account settings",
      chargement: "Loading profile...",
      erreurChargement: "Unable to load your profile. Please sign in again.",
      carteLangueTitre: "Interface language",
      carteLangueDesc: "Select your preferred display language (Français, Malagasy, or English).",
      langueEnregistree: "Language preference saved.",
    },
    patients: {
      titre: "Patient Management",
      sousTitre: "View, register, and update complete patient medical records",
      nouveau: "New Patient",
      placeholderRecherche: "Search by last name, first name, phone, email...",
      pathologie: "Condition / History",
      medecinTraitant: "Attending doctor",
      sexe: "Sex",
      groupeSanguin: "Blood group",
      periodeDu: "Visit / record from",
      periodeAu: "To",
      dossierMedical: "Medical record",
    },
    rendezVous: {
      titre: "Schedule & Appointments",
      sousTitre: "Manage patient appointments and medical availability in real time",
      nouveau: "New Appointment",
      rappels24h: "24h Reminders",
      envoiEnCours: "Sending...",
      liste: "List",
      calendrier: "Calendar",
      rappel: "Remind",
      rappele: "Reminded",
      teleconsultation: "Teleconsultation",
      cabinet: "In-person",
    },
    teleconsultations: {
      titre: "Teleconsultation",
      sousTitre: "Remote medical video consultations between practitioner and patient",
      nouvelleSeance: "New teleconsultation",
      rejoindreSalle: "Open video room",
      demarrer: "Start session",
      terminer: "End session",
      annuler: "Cancel",
      copierLienPatient: "Copy patient link",
      lienCopie: "Link copied",
      envoyerInvitation: "Email link to patient",
      ouvrirOnglet: "Open in new tab",
      quitterSalle: "Close room",
      notesSeance: "Session notes",
      enregistrerNotes: "Save notes",
      aucuneSeance: "No teleconsultation sessions scheduled",
      statuts: {
        PLANIFIEE: "Scheduled",
        EN_COURS: "In progress",
        TERMINEE: "Completed",
        ANNULEE: "Cancelled",
      },
      publicTitre: "Teleconsultation Room",
      publicSousTitre: "You are about to join your video consultation with your doctor.",
      publicRejoindreBouton: "Join video call",
      publicInvalide: "Teleconsultation link not found or expired.",
      publicTerminee: "This teleconsultation session has ended or been cancelled.",
      selectionnerRdv: "Select an appointment", aucunRdvEligible: "No appointment is available for teleconsultation.",
      chargement: "Loading sessions…", erreurChargement: "Could not load teleconsultations.",
      erreurCreation: "Could not schedule this teleconsultation.", creationReussie: "Teleconsultation scheduled.",
      demarrageErreur: "Could not start the session.", finErreur: "Could not end the session.",
      annulationConfirmee: "Teleconsultation cancelled.", notesEnregistrees: "Notes saved.",
      patient: "Patient", medecin: "Doctor", date: "Date and time", enAttenteActivation: "The video room will be available when the doctor starts the session.", actualiser: "Refresh", videoError: "The video room is unavailable. Try again or contact the clinic.",
    },
    dashboard: {
      chargement: "Loading your dashboard...",
      salutation: "Hello",
      titreAdmin: "Administrator Dashboard",
      roleMedecin: "Practicing Physician",
      actualiser: "Refresh",
      actualiserTitle: "Refresh data",
      presenceConfirmee: "Patient arrival confirmed. They are now in the waiting queue.",
      presenceErreur: "Could not confirm the patient's arrival.",
      secretaire: {
        patients: "Registered patients", nouveauxPatients: "New today", rdvJour: "Appointments today",
        salleAttente: "In the waiting room", rdvConfirmer: "To confirm", consultationsJour: "Consultations today",
        facturesEmises: "Invoices issued", encaisseJour: "Collected today",
      },
      medecin: {
        rdvJour: "Appointments today", enAttente: "Waiting", consultesJour: "Seen today",
        totalActes: "Total visits", suivisRecommandes: "Recommended follow-ups", suivisAVenir: "Upcoming follow-ups",
      },
      admin: {
        patients: "Registered patients", consultations: "Total consultations", recettes: "Payments collected",
        resteRecouvrer: "Outstanding balance", tauxRecouvrement: "Collection rate", totalRdv: "Total appointments",
        facturesImpayees: "Unpaid invoices", medecinsPresents: "Doctors present today",
      },
    },
    stocks: {
      titre: "Pharmacy & stock", sousTitre: "Stock is reduced when medication invoices are paid.",
      nouveauMedicament: "New medication", recherchePlaceholder: "Search medication…", commander: "Reorder",
      actif: "Active", modifie: "Medication updated.", ajoute: "Medication added to stock.",
      erreurEnregistrer: "Could not save the medication.", entreeEnregistree: "Stock delivery recorded.",
      inventaireEnregistre: "Stock count recorded.", erreurMouvement: "Could not record the stock movement.",
      medicament: "Medication", prixUnitaire: "Unit price", enStock: "In stock", seuil: "Threshold", actions: "Actions",
      chargement: "Loading stock…", aucunMedicament: "No medication found.", desactive: "inactive", rupture: "out of stock",
      aCommander: "reorder", reception: "Receive stock", ajustement: "Stock count / adjustment", historique: "Movement history",
      nouveau: "New medication", modifierMedicament: "Edit medication", nom: "Name", placeholderNom: "E.g. Amoxicillin", dosage: "Dosage", placeholderDosage: "E.g. 500 mg", forme: "Form",
      unite: "Unit", placeholderUnite: "box, bottle, tube…", seuilAlerte: "Alert threshold", stockInitial: "Initial stock", proposeMedecins: "Available to doctors",
      stockExplainer: "Stock quantity cannot be changed here. Use Receive stock or Stock count to keep a movement history.",
      annuler: "Cancel", enregistrer: "Save", enregistrerEnCours: "Saving…", receptionTitre: "Receive stock",
      inventaireTitre: "Stock count / adjustment", quantiteRecue: "Quantity received", quantiteComptee: "Counted shelf quantity",
      motif: "Reason", motifLivraison: "E.g. Supplier delivery", motifInventaire: "E.g. Monthly count, expired boxes", valider: "Submit",
      historiqueTitre: "Movement history", aucunMouvement: "No movements recorded.", date: "Date", type: "Type", variation: "Change",
      stock: "Stock", motifAuteur: "Reason / author", par: "by", entree: "Receipt", sortie: "Issue",
    },
    consultations: {
      titre: "Medical consultations", dossiers: "records", sousTitre: "Medical records, vital signs, diagnoses, and patient follow-up",
      recherchePlaceholder: "Search by patient, reason, or diagnosis...", du: "From:", au: "To:", reinitialiserFiltres: "Reset filters",
      registre: "Consultation register", page: "Page", sur: "of", resultat: "result", resultats: "results",
      chargement: "Loading medical records…", patienter: "Please wait a moment", aucune: "No consultations found",
      aucunResultat: "No medical record matches your search criteria.", aucunResultatDescription: "Try resetting the filters.",
      effacerFiltres: "Clear filters", dateHeure: "Date & time", patient: "Patient", medecin: "Doctor", motifDiagnostic: "Reason & diagnosis",
      indicateurs: "Vitals", paiement: "Payment", action: "Action", sansContact: "No contact details", motifNonPrecise: "Reason not specified",
      diagnostic: "Diagnosis:", enAttente: "Pending", constantes: "Vitals recorded", sansConstantes: "No vitals recorded", suiviPrevu: "Follow-up planned",
      paye: "Paid", impaye: "Unpaid", gratuit: "Free", consulter: "View", consultation: "consultation", consultations: "consultations",
      precedent: "Previous", suivant: "Next", suiviGratuit: "Free follow-up", ans: "years", neLe: "Born",
      modifierConsultation: "Edit this consultation", fermerDossier: "Close record", modificationReglementee: "Regulated medical record update",
      motifConsultation: "Consultation reason", diagnosticLabel: "Diagnosis", observationsCliniques: "Clinical observations", compteRenduMedical: "Medical report",
    },
    facturation: {
      titre: "Billing & payments", sousTitre: "Track payments, collect fees, and print official receipts",
      nouvelleFacture: "New invoice", factureEnregistree: "Invoice saved successfully.", erreurCreation: "Could not create the invoice.",
      factureEncaissee: "Payment received successfully.", erreurEncaissement: "Could not collect payment.", rendezVousConfirme: "The linked appointment is confirmed.",
      recherchePlaceholder: "Search by patient or description...", type: "Type:", tousTypes: "All types", consultation: "Consultation",
      medicaments: "Medication", statut: "Status:", tousStatuts: "All statuses", impayee: "Unpaid", payee: "Paid", annulee: "Cancelled",
      registre: "Invoice register", chargement: "Loading invoices...", aucune: "No invoices found.", modifierFiltres: "Change your search filters.",
      referenceDate: "Ref. & date", patient: "Patient", designation: "Description", montant: "Amount", action: "Action", encaisser: "Collect payment", recu: "Receipt",
      patientSelectionner: "Select a patient", attacherRdv: "Link to a scheduled appointment", liaisonAutomatique: "Link automatically when payment is collected",
      rdvConfirmePaiement: "The selected appointment will be confirmed automatically when this invoice is paid.", typePrestation: "Service type",
      consultationMedicale: "Medical consultation", designationConsultationDefaut: "Consultation fee", designationMotif: "Description / reason", placeholderDesignation: "E.g. Consultation fee, medical procedure...",
      montantTotal: "Total amount (Ar)", tarifStandard: "Standard fee: 20,000 Ar", annulerAction: "Cancel", creation: "Creating...", creerFacture: "Create invoice",
    },
    audit: {
      accesRestreint: "Restricted access",
      reserveAdmin: "The audit log is strictly reserved for system administrators.",
      retourPatients: "Back to patients",
      rubrique: "Administration & Security",
      entrees: "entries",
      description: "Who viewed, created, changed or deleted what, when and from which address. Entries cannot be modified.",
      actualiser: "Refresh",
      recherchePlaceholder: "User, API path, IP...",
      du: "From",
      au: "to",
      echecsSeulement: "Refusals and errors only",
      filtres: {
        tous: "All actions",
        CONNEXION: "Logins",
        ECHEC_CONNEXION: "Failed logins",
        MOT_DE_PASSE: "Forgotten password",
        CONSULTATION: "Record views",
        CREATION: "Creations",
        MODIFICATION: "Changes",
        SUPPRESSION: "Deletions",
      },
      actions: {
        CONNEXION: "Login",
        ECHEC_CONNEXION: "Failed login",
        MOT_DE_PASSE: "Forgotten password",
        CONSULTATION: "View",
        CREATION: "Creation",
        MODIFICATION: "Change",
        SUPPRESSION: "Deletion",
      },
      colUtilisateur: "User",
      colAction: "Action",
      colRessource: "Resource",
      colResultat: "Result",
      colIp: "IP address",
      chargement: "Loading the log…",
      erreur: "Unable to load the log (check the dates entered).",
      aucune: "No entries",
      modifierCriteres: "Change your search criteria.",
      anonyme: "anonymous",
      reussie: "Succeeded",
      refusee: "Refused",
      page: "Page",
    },
    planning: {
      sousTitre: "Consultation hours, on-call shifts and absences: appointment booking takes them into account automatically.",
      medecin: "Doctor",
      absentAujourdhui: "absent today",
      lectureSeule: "(read only: the schedule is managed by the front desk)",
      aucunMedecin: "No doctor registered.",
      chargement: "Loading…",
      jours: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      du: "From",
      auInclus: "To (inclusive)",
      le: "On",
      de: "From",
      a: "To",
      lendemain: "(next day)",
      motifFacultatif: "Reason (optional)",
      type: "Type",
      supprimer: "Delete",
      typesAbsence: {
        CONGE: "Leave",
        FORMATION: "Training",
        MALADIE: "Sick leave",
        AUTRE: "Other",
      },
      horaires: {
        titre: "Consultation hours",
        aucunePlage: "No time slot defined: appointments can be booked at any time.",
        seulementPlages: "Appointments can only be booked during these slots.",
        pasDeConsultation: "No consultation",
        jour: "Day",
        ajouter: "Add slot",
        ajoutee: "Time slot added.",
        erreurAjout: "Unable to add the slot.",
        erreurSuppression: "Unable to delete the slot.",
      },
      absences: {
        titre: "Planned absences",
        aucune: "No upcoming absence.",
        rdvConcernes: "{n} appointment(s) affected",
        supprimer: "Delete absence",
        placeholderMotif: "E.g. cardiology conference",
        declarer: "Declare absence",
        enregistree: "Absence saved.",
        enregistreeRdv: "Absence saved. {n} appointment(s) to reassign or reschedule.",
        erreurAjout: "Unable to save the absence.",
        erreurSuppression: "Unable to delete the absence.",
      },
      gardes: {
        titre: "On-call shifts",
        description: "Nights, weekends, public holidays: on top of the usual hours. Several doctors can be on call at the same time.",
        aucune: "No upcoming on-call shift.",
        supprimer: "Delete on-call shift",
        placeholderMotif: "E.g. night shift, weekend",
        ajouter: "Add on-call shift",
        enregistree: "On-call shift saved: appointments can be booked in this slot.",
        erreurAjout: "Unable to save the on-call shift.",
        erreurSuppression: "Unable to delete the on-call shift.",
        enCours: "On call right now",
      },
      reaffectation: {
        titre: "Appointments to reassign",
        description: "Upcoming appointments whose doctor is absent or outside their hours. Choose a replacement available at that time (✓ = same specialty), or reschedule the appointment.",
        aucun: "No appointment to reassign.",
        colMedecinPrevu: "Scheduled doctor",
        colRemplacement: "Replacement",
        choisir: "Choose a replacement",
        aucunDisponible: "No doctor available",
        reaffecter: "Reassign",
        ouDecaler: "or reschedule",
        confie: "{patient}'s appointment assigned to {medecin}.",
        erreur: "Unable to reassign this appointment.",
      },
    },
    utilisateurs: {
      reserveAdmin: "This account management area is strictly reserved for system administrators.",
      titre: "User account management",
      comptes: "accounts",
      sousTitre: "Create access, assign job roles and manage staff permissions.",
      nouvelUtilisateur: "New user",
      roles: {
        ADMIN: "Administrator",
        MEDECIN: "Doctor",
        SECRETAIRE: "Secretary",
        PATIENT: "Patient",
      },
      stats: {
        total: "Total",
        comptesEnregistres: "Registered accounts",
        medecins: "Doctors",
        corpsMedical: "Medical staff",
        secretaires: "Secretaries",
        accueil: "Front desk",
        admins: "Admins",
        accesComplet: "Full access",
        actifs: "Active",
        inactifs: "inactive",
        operationnels: "Operational accounts",
      },
      filtres: {
        recherche: "Search by last name, first name, email, username...",
        tousRoles: "All roles",
        tousStatuts: "All statuses",
        actifsSeulement: "Active only",
        inactifsSeulement: "Inactive only",
      },
      table: {
        utilisateur: "User",
        role: "Job role",
        coordonnees: "Contact",
        creeLe: "Created on",
        chargement: "Loading users…",
        aucun: "No user found",
        aucunAide: "Change your search criteria or add a new user.",
        nomNonRenseigne: "No name provided",
        vous: "You",
        nonRenseigne: "Not provided",
        actif: "Active",
        suspendu: "Suspended",
        modifier: "Edit user",
        pasDesactiverSoi: "You cannot deactivate your own account",
        suspendre: "Suspend account",
        activer: "Activate account",
        pasSupprimerSoi: "You cannot delete your own account",
        supprimer: "Delete account",
      },
      form: {
        creerTitre: "Create a user",
        creerSousTitre: "Set the access and role of the new staff member",
        roleAcces: "Role & access level *",
        medecinDesc: "Consultations, prescriptions",
        secretaireDesc: "Patients, appointments",
        adminDesc: "Full management & accounts",
        identifiant: "Username *",
        emailObligatoire: "Email address *",
        email: "Email address",
        prenom: "First name",
        nom: "Last name",
        telephone: "Work phone",
        specialite: "Specialty",
        placeholderSpecialite: "e.g. General medicine",
        numeroOrdre: "Registration no.",
        placeholderNumeroOrdre: "Medical council registration",
        motDePasse: "Initial password *",
        genererMotDePasse: "Generate a strong password",
        copie: "Copied!",
        placeholderMotDePasse: "Password or generated automatically",
        copierMotDePasse: "Copy password",
        activerImmediatement: "Activate the account immediately",
        creationEnCours: "Creating…",
        creerCompte: "Create account",
        modifierTitre: "Edit user",
        modifierSousTitre: "Update the job role and profile information",
        roleMetier: "Job role",
        fixeCreation: "Set at creation",
        roleActuel: "User's current role",
        roleNonModifiable: "Role cannot be changed",
        compteActif: "Active account",
        enregistrement: "Saving…",
        sauvegarder: "Save",
      },
      suppression: {
        titre: "Delete this user?",
        irreversible: "This action cannot be undone",
        confirmation: "Are you sure you want to permanently delete the account of",
        revocation: "All permissions linked to this account will be revoked immediately.",
        enCours: "Deleting…",
        definitivement: "Delete permanently",
      },
      messages: {
        cree: "The user was created successfully.",
        erreurCreation: "Error while creating the user.",
        misAJour: "The information has been updated.",
        erreurModification: "Error while saving changes.",
        compteActive: "Account activated successfully.",
        compteDesactive: "Account deactivated successfully.",
        erreurStatut: "Unable to change the status.",
        supprime: "The user account has been deleted.",
        erreurSuppression: "Unable to delete this account.",
      },
    },
    ordonnances: {
      titre: "Medical prescriptions",
      sousTitre: "Secure prescriptions, structured lines, change tracking and A4 printing",
      creer: "Create a prescription",
      ans: "years",
      recherche: "Search by number, patient, medicine...",
      statutLabel: "Status:",
      statuts: {
        ALL: "All",
        ACTIVE: "Active",
        MODIFIEE: "Modified",
        ANNULEE: "Cancelled",
      },
      table: {
        registre: "Official prescription register",
        nombre: "prescriptions",
        chargement: "Loading prescriptions...",
        aucune: "No prescription found",
        aucuneAide: "Prescriptions written during consultations will appear here.",
        numero: "Prescription no.",
        prescripteur: "Prescribing doctor",
        prescription: "Prescription",
        autres: "more",
        masquerDetails: "Hide details",
        voirLignes: "Show detailed lines",
        imprimer: "Print A4 prescription",
        historique: "View the change audit history",
        corriger: "Correct the prescription",
        annuler: "Formally cancel the prescription",
      },
      lignes: {
        titreDefaut: "Prescribed medicines",
        titreCorrection: "Prescription lines",
        ajouter: "Add a medicine",
        ajouterAutre: "Add another medicine",
        numero: "Medicine #",
        supprimer: "Remove",
        medicament: "Medicine *",
        dosage: "Dosage / Strength",
        placeholderDosage: "E.g. 500 mg, 1 g",
        quantite: "Quantity to dispense",
        delivreCabinet: "Dispensed by the practice",
        enStock: "in stock",
        stockInsuffisant: "insufficient stock",
        forme: "Form",
        doseParPrise: "Dose per intake",
        placeholderDose: "E.g. 1 tablet, 1 spoon",
        voie: "Route of administration",
        frequence: "Frequency / Intakes *",
        placeholderFrequence: "E.g. 3 times a day, morning and evening",
        duree: "Duration *",
        placeholderDuree: "E.g. 7 days, 1 month",
        instructions: "Special instructions",
        placeholderInstructions: "E.g. Take with meals, shake well before use",
        voies: {
          ORALE: "Oral",
          SUBLINGUALE: "Sublingual",
          INJECTABLE_IV: "Intravenous",
          INJECTABLE_IM: "Intramuscular",
          INJECTABLE_SC: "Subcutaneous",
          CUTANEE: "Topical / Local",
          INHALATION: "Inhalation",
          OCULAIRE: "Ocular",
          AURICULAIRE: "Otic",
          NASALE: "Nasal",
          RECTALE: "Rectal",
          AUTRE: "Other",
        },
      },
      combobox: {
        placeholder: "Type the name, e.g. Amoxicillin",
        cabinet: "Practice",
        rupture: "out of stock",
        utiliser: "Use \"{nom}\" (outside pharmacy)",
      },
      creation: {
        consultation: "Consultation *",
        selectionner: "Select a consultation...",
        consultationDefaut: "Consultation",
        generation: "Generating...",
        valider: "Confirm prescription",
      },
      correction: {
        titre: "Correction of prescription",
        patient: "Patient:",
        tracabilite: "Mandatory regulatory traceability",
        explication: "In line with medical requirements, any change to a validated prescription must be justified and will be recorded in the audit history.",
        motif: "Medical reason for the correction *",
        placeholderMotif: "E.g. Replacement due to digestive intolerance, dosage adjustment...",
        enregistrement: "Saving...",
        enregistrer: "Save correction",
      },
      annulation: {
        titre: "Cancel prescription",
        explication: "This will mark the prescription as cancelled. A reason must be recorded.",
        motif: "Reason for cancellation *",
        placeholderMotif: "E.g. Diagnostic error, replaced by another protocol...",
        retour: "Back",
        enCours: "Cancelling...",
        confirmer: "Confirm cancellation",
      },
      historique: {
        titre: "Audit history",
        sousTitre: "Full traceability of corrections made",
        motif: "Reason:",
        initiale: "Initial prescription:",
        nouvelle: "New prescription:",
      },
      messages: {
        cree: "Prescription written and saved successfully.",
        erreurCreation: "Error while creating the prescription.",
        corrigee: "Prescription corrected successfully. The audit history has been updated.",
        erreurModification: "Error while editing the prescription.",
        annulee: "Prescription formally cancelled.",
        erreurAnnulation: "Error while cancelling the prescription.",
      },
    },
    examens: {
      titre: "Medical exam & laboratory requests",
      sousTitre: "Prescription and follow-up of lab tests and imaging exams.",
      sansFacturation: "No internal billing",
      prescrire: "Prescribe an exam",
      ans: "years",
      praticien: "Practitioner",
      categories: {
        BIOLOGIE: "Biology",
        IMAGERIE: "Imaging",
        AUTRE: "Exploration",
      },
      categoriesLongues: {
        BIOLOGIE: "Lab test / Laboratory",
        IMAGERIE: "Medical imaging / Radiology",
        AUTRE: "Other exam / Exploration",
      },
      statuts: {
        ACTIVE: "Active",
        MODIFIEE: "Modified",
        ANNULEE: "Cancelled",
      },
      filtres: {
        toutes: "All",
        laboratoire: "Laboratory & Biology",
        radiologie: "Radiology",
        autres: "Others",
        reinitialiser: "Reset all criteria",
        effacer: "Clear",
        recherche: "Search by no., patient, prescribing doctor, test...",
        tous: "All",
        actives: "Active",
        modifiees: "Modified",
        annulees: "Cancelled",
      },
      table: {
        titreBio: "Prescribed lab tests",
        titreImg: "Prescribed imaging exams",
        titreAutre: "Other medical explorations",
        titreTous: "Exam request register",
        aide: "Click a row to show details and instructions",
        chargement: "Loading exam requests...",
        aucuneBio: "No lab test found",
        aucune: "No exam request found",
        aucunResultatFiltres: "No result matches your filters. Try broadening your criteria.",
        aucunePrescription: "No exam prescription has been recorded yet.",
        effacerFiltres: "Clear filters",
        numero: "Number",
        prescripteur: "Prescribing doctor",
        analysesPrescrites: "Prescribed tests",
        examensPrescrits: "Prescribed exams",
        autres: "more",
        aucunExamen: "No exam",
        apercu: "Official preview of the request",
        imprimer: "Print the request",
        audit: "Medico-legal audit of changes",
        modifier: "Edit with mandatory reason",
        annuler: "Cancel the request",
      },
      detail: {
        titre: "Request details",
        consultation: "Consultation",
        patient: "Patient:",
        delivreePar: "Issued by",
        le: "on",
        apercu: "Official preview",
        imprimer: "Print A4",
        renseignements: "Clinical information & context",
        precautions: "Precautions:",
        aucuneInstruction: "No special instructions",
      },
      lignes: {
        titre: "Prescribed exams",
        ajouter: "Add an exam",
        numero: "Exam #",
        supprimerLigne: "Remove this line",
        supprimer: "Remove",
        nom: "Exam name *",
        placeholderNom: "E.g. CBC + CRP, Chest X-ray...",
        categorie: "Category *",
        instructions: "Instructions / Precautions",
        placeholderInstructions: "E.g. Fasting in the morning, full bladder, front and side...",
      },
      creation: {
        titre: "New medical exam request",
        consultation: "Consultation *",
        selectionner: "-- Select a patient consultation --",
        consultationDefaut: "Consultation",
        consultationDu: "Consultation of",
        renseignements: "Clinical information",
        placeholderRenseignements: "E.g. Pre-op check-up, suspected pneumonia, unexplained fever...",
        enCours: "Creating...",
        valider: "Confirm prescription",
      },
      modification: {
        titre: "Edit request",
        motif: "Mandatory reason for the change *",
        placeholderMotif: "E.g. Clarification of the X-ray view, additional check-up...",
        enCours: "Saving...",
        valider: "Save changes",
      },
      annulation: {
        titre: "Cancel request",
        explication: "Cancellation is final. It preserves the medico-legal integrity of the patient record and records the reason.",
        motif: "Mandatory reason for cancellation *",
        placeholderMotif: "E.g. Wrong referral, patient hospitalised, exams done on site...",
        enCours: "Cancelling...",
        confirmer: "Confirm cancellation",
      },
      historique: {
        titre: "Change history — Request",
        aucune: "No change recorded for this request.",
        motif: "Recorded reason:",
        anciens: "Previously prescribed exams:",
      },
      apercu: {
        titre: "Official preview — Request",
        imprimer: "Print in A4 format",
      },
      messages: {
        selectionnerConsultation: "Please select a consultation.",
        auMoinsUnExamen: "Please specify at least one medical exam.",
        creee: "Exam request {numero} created successfully.",
        erreurCreation: "Error while creating the request.",
        motifCorrectionObligatoire: "The correction reason is required.",
        demandeSansExamen: "The request must include at least one exam.",
        modifiee: "Request {numero} updated successfully.",
        erreurModification: "Error while updating.",
        motifAnnulationObligatoire: "The cancellation reason is required.",
        annulee: "Exam request {numero} cancelled successfully.",
        erreurAnnulation: "Error while cancelling.",
      },
    },
    agenda: {
      rappelsTitre: "Send email reminders for appointments in the next 24 hours",
      statuts: {
        PLANIFIE: "Scheduled",
        CONFIRME: "Confirmed",
        ANNULE: "Cancelled",
        NON_VENU: "No-show",
        TERMINE: "Completed",
      },
      statutSelect: {
        annulerRdv: "Cancel appointment",
        patientNonVenu: "Patient did not show",
        corrigerConfirme: "Correct: Confirmed",
        retablirPlanifie: "Restore to Scheduled",
        confirmAnnuler: "Are you sure you want to cancel this appointment?",
        confirmNonVenu: "Mark the patient as a no-show? Their unpaid invoice will be cancelled.",
      },
      filtres: {
        recherche: "Search by patient, reason...",
        statut: "Status:",
        tousStatuts: "All statuses",
        medecin: "Doctor:",
        tousMedecins: "All doctors",
        absent: "Absent",
        toutesDates: "All dates",
        datePrecise: "Specific date",
        intervalle: "Date range",
        debut: "Start",
        fin: "End",
        a: "to",
      },
      liste: {
        titre: "Scheduled appointments",
        pagination: "Page {page} of {total} ({n} result(s))",
        affichagePage: "Showing page {page} of {total}",
        chargement: "Loading the schedule…",
        aucun: "No appointment found",
        aucunAide: "Change your filters or book a new slot.",
        colDateHeure: "Date & time",
        colType: "Type",
        colPaiement: "Payment",
        colMotif: "Reason",
      },
      ligne: {
        aucunContact: "No contact",
        medecinAbsent: "Doctor absent",
        suivi: "Follow-up",
        consultation: "Consultation",
        voirOrigine: "View details and prescriptions of the original visit",
        origine: "Origin",
        paye: "Paid",
        impaye: "Unpaid",
        gratuit: "Free",
        encaisser: "Collect",
        voirConsultation: "View consultation",
        consulter: "Consult",
        aucunCourriel: "No email on file for this patient",
        rappelDejaEnvoye: "Reminder already sent on {date} (click to resend)",
        envoyerRappel: "Send an email reminder to {email}",
        modifierRdv: "Edit appointment",
        editer: "Edit",
        confirmAnnuler: "Are you sure you want to cancel this appointment? The time slot will be freed.",
        annulerRdv: "Cancel appointment",
        annuler: "Cancel",
        retablirTitre: "Restore the appointment to Scheduled",
        retablir: "Restore",
        confirmSupprimer: "Do you really want to permanently delete this appointment?",
        supprimer: "Delete permanently",
      },
      calendrier: {
        aujourdhui: "Today",
        vueJour: "Day view",
        vueSemaine: "Week view",
        creneauFixe: "Fixed 30-min display slot:",
        deuxRdvImpossible: "2 appointments at the same time = Not allowed",
        creneau: "Slot",
        absentAujourdhui: "Absent today",
        conflit: "Conflict: 2 appointments at the same time is not allowed!",
        conflitCourt: "Time conflict!",
        creneauOccupe: "This slot already has an appointment at this exact time. Two appointments cannot be booked at the same time.",
      },
      creneaux: {
        choisir: "Choose a doctor and a date to see free slots.",
        recherche: "Looking for free slots…",
        absent: "Doctor absent that day ({motif}): choose another date or doctor.",
        aucun: "No free slot that day",
        journeeComplete: " (fully booked or no consultation)",
        libres: "{n} free slot(s) of {duree} min",
        horairesNonRenseignes: " (doctor's hours not set: 8am-5pm)",
      },
    },
    agendaForm: {
      creerTitre: "Book a new appointment",
      modifierTitre: "Edit appointment",
      patient: "Patient *",
      selectionnerPatient: "Select a patient",
      medecin: "Doctor *",
      selectionnerMedecin: "Select a doctor",
      absentAujourdhui: "Absent today",
      absent: "Absent",
      present: "Present",
      medecinAbsentCreation: "This doctor is absent today. Please choose another date or doctor.",
      medecinAbsentModification: "This doctor is absent today. Cannot move the appointment to today.",
      date: "Date *",
      heure: "Time *",
      typeVisite: "Visit type *",
      consultation: "Consultation",
      suivi: "Follow-up",
      suiviGrise: "Follow-up unavailable: no paid consultation for this patient in the last 15 days.",
      eligible: "Patient eligible for a free follow-up.",
      motifSuivi: "Follow-up reason",
      placeholderMotifSuivi: "E.g. Post-treatment follow-up, clinical progress...",
      enregistrement: "Saving...",
      confirmer: "Confirm appointment",
      modification: "Saving...",
      enregistrerModifications: "Save changes",
      encaissement: {
        titrePaye: "Payment collected",
        titre: "Collecting consultation fees",
        designation: "Description",
        fraisConsultation: "Consultation fees",
        montant: "Amount due",
        enregistre: "Payment recorded successfully!",
        confirme: "The appointment is now confirmed. You can print the official receipt for the patient.",
        explication: "The patient pays the consultation fees at the front desk. Collecting payment will confirm the appointment automatically.",
        imprimerRecu: "Print receipt",
        plusTard: "Later",
        enCours: "Collecting...",
        maintenant: "Collect now",
      },
      messages: {
        presenceMaj: "Attendance status updated successfully.",
        erreurPresence: "Error while updating attendance.",
        paiementEncaisse: "Payment collected successfully. Appointment confirmed.",
        erreurEncaissement: "Error while collecting payment.",
        aucuneFacture: "No unpaid invoice found for this appointment.",
        erreurFacture: "Error while fetching the invoice.",
        planifie: "Appointment booked successfully.",
        suiviPlanifie: "Free follow-up appointment booked successfully.",
        erreurPlanification: "Error while booking.",
        modifie: "Appointment updated successfully.",
        erreurModification: "Error while saving changes.",
        statutMaj: "Appointment status updated.",
        transitionInterdite: "Status change not allowed.",
        annule: "Appointment cancelled. The slot is now free.",
        erreurAnnulation: "Error while cancelling.",
        supprime: "Appointment permanently deleted.",
        erreurSuppression: "Error while deleting.",
        rappelEnvoye: "Reminder sent by email.",
        erreurRappel: "Unable to send the reminder.",
        rappelsGroupes: "24h reminders: {envoyes} sent out of {eligibles} eligible",
        sansEmail: " ({n} without email)",
        erreurRappels: "Error while sending reminders.",
        consultationEnregistree: "Consultation saved successfully. Appointment marked as Completed.",
        erreurConsultation: "Error while saving the consultation.",
        consultationModifiee: "Consultation updated successfully.",
        erreurModifConsultation: "Error while updating the consultation.",
        erreurOrigine: "Unable to load the original consultation.",
      },
    },
    agendaConsult: {
      rediger: "Write the consultation",
      patient: "Patient:",
      patientTitre: "Patient",
      rdvDu: "Appointment on",
      dossierCles: "Patient record — Key medical data",
      allergies: "⚠️ Known allergies:",
      aucuneAllergie: "No allergy reported",
      antecedents: "📋 Medical history:",
      aucunAntecedent: "No medical history recorded",
      motifConsultation: "Reason for visit *",
      placeholderMotif: "E.g. Abdominal pain, fever...",
      constantes: "Vital signs",
      imc: "BMI",
      imcCategories: {
        insuffisance: "Underweight",
        normal: "Normal weight",
        surpoids: "Overweight",
        obesite: "Obesity",
      },
      temp: "Temp. (°C)",
      temperature: "Temperature",
      tension: "Blood pressure",
      pouls: "Pulse",
      poulsBpm: "Pulse (bpm)",
      poids: "Weight",
      poidsKg: "Weight (kg)",
      taille: "Height",
      tailleCm: "Height (cm)",
      observations: "Clinical observations",
      placeholderObservations: "Auscultation, physical examination...",
      diagnostic: "Diagnosis *",
      diagnosticTitre: "Diagnosis",
      placeholderDiagnostic: "Diagnostic hypothesis or conclusion...",
      compteRendu: "Medical report",
      placeholderCompteRendu: "Detailed report, protocol...",
      dateSuivi: "Recommended follow-up date",
      dateSuiviAide: "Indicative follow-up date. Does not create an appointment or block any slot.",
      enregistrement: "Saving...",
      validerTerminer: "Confirm and complete the appointment",
      enregistrer: "Save",
      motifModification: "Mandatory reason for the change *",
      justification: "A justification is required to keep this change traceable in the medical record.",
      placeholderCorrection: "E.g. Diagnostic clarification after imaging...",
      motif: "Reason *",
      motifTitre: "Reason",
      detail: {
        modifierTitre: "Edit consultation",
        titre: "Medical consultation",
        consultationDu: "Consultation of",
        dateSuivi: "Recommended follow-up date:",
        aucuneObservation: "No observation recorded",
        nonRenseigne: "Not provided",
        aucunCompteRendu: "No report written",
        historique: "Correction history & audit",
        modifiePar: "Changed by",
        motif: "Reason:",
        champsModifies: "Changed fields:",
        registreOrdonnances: "Prescription register →",
        registreExamens: "Exam register →",
        modifier: "Edit",
      },
      origine: {
        titre: "Original consultation",
        sousTitre: "Reference record for the free follow-up visit",
        chargement: "Loading the original consultation…",
        medecinOrigine: "Original doctor:",
        dateConsultation: "Consultation date:",
        statutPaiement: "Initial payment status:",
        paye: "Paid",
        nonRenseigne: "Not provided",
        observations: "Observations",
        compteRendu: "Report",
        ordonnancesDelivrees: "Prescriptions issued during the original consultation",
        aucuneOrdonnance: "No prescription written during this consultation.",
        ordonnanceNo: "Prescription #",
        medicaments: "Medicines:",
        posologie: "Dosage:",
        duree: "Duration:",
        indisponible: "Consultation details unavailable.",
      },
      prescriptions: {
        ordonnances: "Prescriptions",
        gererOrdonnances: "Manage in Prescriptions",
        ouvrirOrdonnances: "Open in Prescriptions →",
        aucuneOrdonnance: "No prescription was issued during this consultation.",
        imprimer: "Print",
        prise: "Intake:",
        frequence: "Frequency:",
        voie: "Route:",
        aucunMedicament: "No medicine specified",
        examens: "Medical exam requests",
        gererExamens: "Manage in Exams",
        ouvrirExamens: "Open in Exams →",
        aucunExamen: "No exam request was prescribed during this consultation.",
        demandeNo: "Request #",
        renseignements: "Clinical info:",
        prestataireExterne: "Exams performed by an approved external provider.",
      },
    },
    pages: {
      dashboardTitre: "Dashboard",
      consultationsTitre: "Consultations",
      ordonnancesTitre: "Prescriptions",
      examensTitre: "Medical exams",
      facturationTitre: "Billing",
      stocksTitre: "Pharmacy & stock",
      planningTitre: "Doctor schedules",
      utilisateursTitre: "Users",
      auditTitre: "Audit log",
    },
  },
}
