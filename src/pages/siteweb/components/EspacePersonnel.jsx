import React, { useCallback, useEffect, useState, useRef } from "react"
import { Card } from "primereact/card"
import { Button } from "primereact/button"
import { Avatar } from "primereact/avatar"
import { Badge } from "primereact/badge"
import { Tag } from "primereact/tag"
import { ProgressBar } from "primereact/progressbar"
import { InputText } from "primereact/inputtext"
import { Dropdown } from "primereact/dropdown"
import { Divider } from "primereact/divider"
import { Menu } from "primereact/menu"
import { DataTable } from "primereact/datatable"
import { Column } from "primereact/column"
import { Chip } from "primereact/chip"
import { Dialog } from "primereact/dialog"
import { Password } from "primereact/password"
import { FileUpload } from "primereact/fileupload"
import "primereact/resources/primereact.min.css"
import "primeicons/primeicons.css"
import { useDispatch, useSelector } from "react-redux"
import { userSelector } from "../../../store/selectors/userSelector"
import { useNavigate } from "react-router-dom"
import { setUserAction } from "../../../store/actions/userActions"
import DossierModal from "../../depot_dossier/components/dossiermodal"
import fetchApi from "../../../helpers/fetchApi"
import moment from "moment"
import DemandeDetailsPage from "../../depot_dossier/components/DemandeDetailsPage"
import TraitementDossier from "../../depot_dossier/dossier_traitement_page"
import { SlideMenu } from "primereact/slidemenu"

export default function EspacePersonnel() {
   const [activeTab, setActiveTab] = useState("dashboard")
   const [notifications] = useState(3)
   const [searchValue, setSearchValue] = useState("")
   const [selectedStatut, setSelectedStatut] = useState(null)
   const users = useSelector(userSelector)
   const [requerantModal, setRequerantModal] = useState(false)
   const [editProfileModal, setEditProfileModal] = useState(false)
   const [certificats, setCertificats] = useState([])
   const [loadingCertificats, setLoadingCertificats] = useState(false)
   const [selectedDemandeId, setSelectedDemandeId] = useState(null)
   const [viewMode, setViewMode] = useState(null)
   const menu = useRef(null)

   const showRequerantModal = () => {
      setRequerantModal(!requerantModal)
   }
   const [inViewMenuItem, setInViewMenuItem] = useState(null)
   const [canRevoir, setCanRevoir] = useState(false)

   const [lazyState, setlazyState] = useState({
      first: 0,
      rows: 10,
      page: 1,
      sortField: null,
      sortOrder: null,
      search: "",
      USER_ID: users?.ID_REQUERANT,
      filters: {
         name: { value: "", matchMode: "contains" },
         "country.name": { value: "", matchMode: "contains" },
         company: { value: "", matchMode: "contains" },
         "representative.name": { value: "", matchMode: "contains" },
      },
   })

   const [profileForm, setProfileForm] = useState({
      nom: "",
      prenom: "",
      email: "",
      telephone: "",
      adresse: "",
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
   })

   const [demandees, setDemandees] = useState([])
   console.log(demandees, "les donnees")
   const [loading, setLoading] = useState(false)

   const fetchDemandes = useCallback(async () => {
      try {
         setLoading(true)
         const baseurl = `/admin/demande/all/?`
         let url = baseurl
         for (let key in lazyState) {
            const value = lazyState[key]
            if (value) {
               if (typeof value == "object") {
                  url += `${key}=${JSON.stringify(value)}&`
               } else {
                  url += `${key}=${value}&`
               }
            }
         }
         const res = await fetchApi(url)
         setDemandees(res.result.data)
      } catch (error) {
         console.log(error)
      } finally {
         setLoading(false)
      }
   }, [lazyState])

   const [infoActuel, setInfoActuel] = useState()
   const fetchInformationActuel = useCallback(async () => {
      setLoading(true)
      try {
         const infoResponse = await fetchApi(`/admin/demande/getInfoprocess/${demandees?.[0]?.ID_ETAPE}`)
         const infoData = await infoResponse.result.data
         setInfoActuel(infoData)
      } catch (err) {
         console.error("Erreur de chargement des données:", err)
         setError(`Une erreur est survenue: ${err.message}`)
      } finally {
         setLoading(false)
      }
   }, [demandees])

   useEffect(() => {
      fetchInformationActuel()
   }, [demandees])

   // Fonction pour récupérer les certificats
   const fetchCertificats = useCallback(async () => {
      try {
         setLoadingCertificats(true)
         // Remplacez cette URL par votre endpoint pour récupérer les certificats
         const res = await fetchApi(`/admin/certificats/utilisateur/${users.ID_UTILISATEUR}`)
         setCertificats(res.result.data || [])
      } catch (error) {
         console.log("Erreur lors du chargement des certificats:", error)
         setCertificats([])
      } finally {
         setLoadingCertificats(false)
      }
   }, [users.ID_UTILISATEUR])

   // Fonction pour mettre à jour le profil
   const updateProfile = async () => {
      try {
         const response = await fetchApi("/admin/utilisateur/update", {
            method: "POST",
            body: JSON.stringify({
               id_utilisateur: users.ID_UTILISATEUR,
               nom: profileForm.nom,
               prenom: profileForm.prenom,
               email: profileForm.email,
               telephone: profileForm.telephone,
               adresse: profileForm.adresse,
            }),
         })

         if (response.success) {
            // Mettre à jour les données dans le store/localStorage
            const updatedUser = { ...users, ...profileForm }
            dispacth(setUserAction(updatedUser))
            localStorage.setItem("user", JSON.stringify(updatedUser))
            setEditProfileModal(false)
            // Afficher un message de succès
         }
      } catch (error) {
         console.log("Erreur lors de la mise à jour du profil:", error)
      }
   }

   useEffect(() => {
      fetchDemandes()
      if (activeTab === "documents") {
         fetchCertificats()
      }
   }, [lazyState, activeTab])

   // Initialiser le formulaire avec les données utilisateur
   useEffect(() => {
      if (users) {
         setProfileForm({
            nom: users.NOM || "",
            prenom: users.PRENOM || "",
            email: users.EMAIL || "",
            telephone: users.TELEPHONE || "",
            adresse: users.ADRESSE || "",
            currentPassword: "",
            newPassword: "",
            confirmPassword: "",
         })
      }
   }, [users])

   // Calcul des statistiques basées sur les données réelles
   const calculateStatistics = () => {
      const total = demandees?.length || 0

      const approuvees =
         demandees?.filter(
            (demande) =>
               demande.statut?.DESCRIPTION?.includes("Approuvée") || demande.statut?.DESCRIPTION?.includes("Terminée"),
         ).length || 0

      const enCours =
         demandees?.filter(
            (demande) =>
               demande.statut?.DESCRIPTION?.includes("En cours") ||
               demande.statut?.DESCRIPTION?.includes("En traitement"),
         ).length || 0

      const enAttente = demandees?.filter((demande) => demande.statut?.DESCRIPTION?.includes("En attente")).length || 0

      return {
         total,
         approuvees,
         enCours,
         enAttente,
      }
   }

   const stats = calculateStatistics()

   const statistiques = [
      {
         label: "Demandes totales",
         valeur: stats.total.toString(),
         icon: "pi-file-edit",
         couleur: "linear-gradient(135deg, #3B82F6, #1D4ED8)",
         trend: "+2",
      },
      {
         label: "Approuvées/Terminées",
         valeur: stats.approuvees.toString(),
         icon: "pi-check-circle",
         couleur: "linear-gradient(135deg, #10B981, #047857)",
         trend: "+1",
      },
      {
         label: "En cours",
         valeur: stats.enCours.toString(),
         icon: "pi-clock",
         couleur: "linear-gradient(135deg, #F59E0B, #D97706)",
         trend: "0",
      },
      {
         label: "En attente",
         valeur: stats.enAttente.toString(),
         icon: "pi-hourglass",
         couleur: "linear-gradient(135deg, #8B5CF6, #7C3AED)",
         trend: "+3",
      },
   ]

   const quickActions = [
      { label: "Nouvelle demande", icon: "pi pi-plus", color: "bg-blue-500", command: showRequerantModal },
      {
         label: "Mes certificats",
         icon: "pi pi-file-pdf",
         color: "bg-green-500",
         command: () => setActiveTab("documents"),
      },
      { label: "Consulter aides", icon: "pi pi-info-circle", color: "bg-purple-500" },
      { label: "Contact support", icon: "pi pi-headset", color: "bg-orange-500" },
   ]

   // Définition de statutOptions basée sur les données réelles
   const getStatutOptions = () => {
      const statuts =
         demandees
            ?.map((demande) => demande.statut?.DESCRIPTION)
            ?.filter((value, index, self) => self.indexOf(value) === index && value)
            ?.map((statut) => ({ label: statut, value: statut })) || []

      return [{ label: "Tous les statuts", value: null }, ...statuts]
   }

   const statutOptions = getStatutOptions()

   const dispacth = useDispatch()
   const navigate = useNavigate()

   const handleAccept = async () => {
      dispacth(setUserAction(null))
      localStorage.setItem("user", null)
      navigate("/")
   }

   const menuItems = [
      {
         label: "Tableau de bord",
         icon: "pi pi-chart-bar",
         command: () => setActiveTab("dashboard"),
         className: activeTab === "dashboard" ? "active-menu-item" : "",
      },
      {
         label: "Mes demandes",
         icon: "pi pi-file-edit",
         command: () => setActiveTab("demandes"),
         className: activeTab === "demandes" ? "active-menu-item" : "",
      },
      {
         label: "Certificats",
         icon: "pi pi-file-pdf",
         command: () => setActiveTab("documents"),
         className: activeTab === "documents" ? "active-menu-item" : "",
      },
      {
         label: "Mon profil",
         icon: "pi pi-user",
         command: () => setActiveTab("profil"),
         className: activeTab === "profil" ? "active-menu-item" : "",
      },
      {
         label: "Déconnexion",
         icon: "pi pi-sign-out",
         command: () => handleAccept(),
      },
   ]

   const checkIfRevoirDemande = async (idDemande) => {
      try {
         const data = await fetchApi(`/admin/demande/getDemandeCorrection/${idDemande}`)

         return data
      } catch (error) {
         console.error("Erreur checkIfRevoirDemande:", error)
         return { exists: false }
      }
   }

   const actionsBodyTemplate = (item) => {
      useEffect(() => {
         let isMounted = true

         const fetchRevoir = async () => {
            const result = await checkIfRevoirDemande(item.ID_DEMANDE)
            if (isMounted) setCanRevoir(result.exists)
         }

         fetchRevoir()

         return () => {
            isMounted = false
         }
      }, [item.ID_DEMANDE])

      const items = [
         {
            label: "Détails",
            icon: "pi pi-eye",
            command: () => {
               setSelectedDemandeId(item?.ID_DEMANDE)
               setViewMode("details")
               setActiveTab("view-demande")
            },
         },
         //  {
         //    label: "Traitement",
         //    icon: "pi pi-pencil",
         //    command: () => {
         //      setSelectedDemandeId(item?.ID_DEMANDE);
         //      setViewMode("traitement");
         //      setActiveTab("view-demande");
         //    },
         //  },
      ]
       const showModalCorrection= ()=>{
         
       }
      // Ajouter l'option "Revoir la demande" si canRevoir est true
      if (canRevoir) {
         items.push({
            label: "Revoir la demande",
            icon: "pi pi-refresh",
            command: () => {
               setSelectedDemandeId(item?.ID_DEMANDE)
               setViewMode("revoir")
               setActiveTab("view-demande")
            },
         })
      }

      return (
         <>
            <SlideMenu
               ref={menu}
               model={items}
               popup
               viewportHeight={200}
               menuWidth={200}
               onHide={() => setInViewMenuItem(null)}
            />
            <Button
               icon="pi pi-ellipsis-v"
               rounded
               text
               severity="secondary"
               onClick={(event) => {
                  setInViewMenuItem(item)
                  menu.current.toggle(event)
               }}
            />
         </>
      )
   }

   const getStatutSeverity = (statut) => {
      const statutValue = typeof statut === "object" ? statut?.DESCRIPTION : statut

      switch (statutValue) {
         case "Approuvée":
         case "Terminée":
            return "success"
         case "En cours":
         case "En traitement":
            return "info"
         case "En attente":
            return "warning"
         case "Rejetée":
            return "danger"
         default:
            return null
      }
   }

   const statutBodyTemplate = (rowData) => {
      const statutValue = typeof rowData.statut === "object" ? rowData.statut?.DESCRIPTION : rowData.statut

      return (
         <div className="flex align-items-center gap-2">
            <Tag
               value={statutValue}
               severity={getStatutSeverity(statutValue)}
               icon={`pi ${
                  statutValue === "Approuvée" || statutValue === "Terminée"
                     ? "pi-check"
                     : statutValue === "Rejetée"
                       ? "pi-times"
                       : "pi-clock"
               }`}
            />
         </div>
      )
   }

   // const actionsBodyTemplate = (rowData) => {
   //    return (
   //       <div className="flex gap-1">
   //          <Button icon="pi pi-ellipsis-v" rounded text severity="secondary" />
   //       </div>
   //    )
   // }
   const handleBackToList = () => {
      setActiveTab("demandes")
      setSelectedDemandeId(null)
      setViewMode(null)
      fetchDemandes() // Recharger la liste
   }

   // Template pour les certificats
   const certificatTemplate = (certificat) => {
      return (
         <div className="flex align-items-center justify-content-between p-3 border-round-lg mb-3 surface-card hover:surface-hover transition-duration-150 cursor-pointer">
            <div className="flex align-items-center gap-3">
               <div className="bg-red-100 text-red-600 p-3 border-round-lg">
                  <i className="pi pi-file-pdf text-xl"></i>
               </div>
               <div>
                  <h4 className="font-semibold m-0 mb-1 text-900">{certificat.nom}</h4>
                  <div className="flex align-items-center gap-3 text-sm">
                     <span className="text-600">{certificat.type}</span>
                     <span className="text-600">•</span>
                     <span className="text-600">{certificat.date_emission}</span>
                     <Tag value={certificat.statut} severity="success" className="text-xs" />
                  </div>
               </div>
            </div>
            <Button
               icon="pi pi-download"
               rounded
               text
               severity="help"
               className="hover:bg-blue-100"
               onClick={() => window.open(certificat.url, "_blank")}
            />
         </div>
      )
   }

   // Filtrer les demandes selon le statut sélectionné
   const filteredDemandes = selectedStatut
      ? demandees.filter((demande) => demande.statut?.DESCRIPTION === selectedStatut)
      : demandees

   // Données mock pour les certificats (à remplacer par vos vraies données)
   const mockCertificats = [
      {
         id: 1,
         nom: "Certificat_Phytosanitaire_2024.pdf",
         type: "PDF",
         date_emission: "20/09/2024",
         statut: "Valide",
         url: "/certificats/certificat1.pdf",
      },
      {
         id: 2,
         nom: "Autorisation_Import_2024.pdf",
         type: "PDF",
         date_emission: "15/08/2024",
         statut: "Valide",
         url: "/certificats/certificat2.pdf",
      },
   ]

   return (
      <>
         <div className="min-h-screen bg-gray-50 flex flex-column">
            {/* Header */}
            <div className="bg-green-600 text-white shadow-2 flex-shrink-0">
               <div className="p-4" style={{ maxWidth: "1400px", margin: "0 auto" }}>
                  <div className="flex align-items-center justify-content-between">
                     <div className="flex align-items-center gap-4">
                        <div className="flex align-items-center gap-3">
                           <Avatar
                              icon="pi pi-leaf"
                              size="large"
                              shape="circle"
                              className="bg-white text-green-700 shadow-lg"
                           />
                           <div>
                              <h1 className="text-2xl font-bold m-0">Portail Agricole</h1>
                              <p className="text-sm m-0 opacity-90">
                                 Ministère de l'Agriculture - République de Guinée
                              </p>
                           </div>
                        </div>
                     </div>

                     <div className="flex align-items-center gap-4">
                        <div className="relative">
                           <Button
                              icon="pi pi-bell"
                              rounded
                              text
                              className="text-white hover:bg-white hover:bg-opacity-20 transition-colors"
                              badge={notifications.toString()}
                              badgeClassName="absolute -top-1 -right-1 bg-red-500 text-white"
                           />
                        </div>

                        <div className="flex align-items-center gap-3 p-2 pl-3 bg-green-700 border-round-lg">
                           <Avatar
                              label={`${users?.NOM?.charAt(0) || ""}${users?.PRENOM?.charAt(0) || ""}`}
                              shape="circle"
                              className="bg-white text-green-700 shadow-md"
                           />
                           <div className="hidden md:block">
                              <div className="font-semibold text-sm">
                                 {users?.NOM} {users?.PRENOM}
                              </div>
                              <div className="text-xs opacity-90">Utilisateur</div>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>

            {/* Main Content */}
            <div className="flex-grow-1" style={{ maxWidth: "1400px", margin: "0 auto", width: "100%" }}>
               <div className="grid h-full p-4">
                  {/* Sidebar */}
                  <div className="col-12 lg:col-3">
                     <Card className="shadow-2 border-round-xl overflow-hidden p-0 h-full">
                        <div className="bg-green-600 p-5 text-center text-white">
                           <Avatar
                              label={`${users?.NOM?.charAt(0) || ""}${users?.PRENOM?.charAt(0) || ""}`}
                              size="xlarge"
                              shape="circle"
                              className="bg-white text-green-700 shadow-lg mb-3 border-2 border-white"
                           />
                           <h3 className="font-bold text-lg m-0">
                              {users?.NOM} {users?.PRENOM}
                           </h3>
                           <p className="text-sm mt-1 m-0 opacity-90">{users?.TELEPHONE}</p>
                           <div className="flex align-items-center justify-content-center gap-1 mt-2">
                              <i className="pi pi-verified text-sm text-blue-300"></i>
                              <span className="text-xs">Compte vérifié</span>
                           </div>
                        </div>

                        <div className="p-3">
                           <Menu model={menuItems} className="w-full border-none" />
                        </div>

                        <div className="p-3 border-top-1 surface-border">
                           <div className="text-sm font-semibold text-600 mb-2">Statistiques rapides</div>
                           <div className="grid text-center">
                              <div className="col-6">
                                 <div className="text-xl font-bold text-900">{stats.total}</div>
                                 <div className="text-xs text-600">Demandes</div>
                              </div>
                              <div className="col-6">
                                 <div className="text-xl font-bold text-900">{stats.approuvees}</div>
                                 <div className="text-xs text-600">Approuvées</div>
                              </div>
                           </div>
                        </div>
                     </Card>
                  </div>

                  {/* Content Area */}
                  <div className="col-12 lg:col-9">
                     <div
                        className="custom-scrollbar"
                        style={{
                           overflowY: "auto",
                           maxHeight: "calc(100vh - 120px)",
                        }}
                     >
                        {/* Dashboard Tab */}
                        {activeTab === "dashboard" && (
                           <div className="space-y-4 pr-2">
                              <Card className="shadow-2 mb-4 border-round-xl bg-gradient-to-r from-blue-50 to-cyan-50 border-1 surface-border">
                                 <div className="flex align-items-center justify-content-between">
                                    <div>
                                       <h2 className="text-3xl font-bold text-900 m-0">
                                          Bonjour, {users?.NOM} {users?.PRENOM}! 👋
                                       </h2>
                                       <p className="text-600 m-0 mt-2">Voici un aperçu de vos activités et demandes</p>
                                    </div>
                                    <Button
                                       onClick={showRequerantModal}
                                       label="Nouvelle demande"
                                       icon="pi pi-plus"
                                       className="bg-green-600 border-green-600 shadow-lg hover:bg-green-700 transition-colors"
                                    />
                                 </div>
                              </Card>

                              <div className="grid">
                                 {statistiques.map((stat, index) => (
                                    <div key={index} className="col-12 md:col-6 xl:col-3">
                                       <Card className="mb-4 shadow-2 border-round-xl border-1 surface-border hover:shadow-4 transition-all transition-duration-300 cursor-pointer">
                                          <div className="flex align-items-center justify-content-between">
                                             <div>
                                                <p className="text-sm font-semibold text-600 m-0 mb-1">{stat.label}</p>
                                                <div className="flex align-items-end gap-2">
                                                   <p className="text-3xl font-bold text-900 m-0">{stat.valeur}</p>
                                                   <span className="text-sm font-semibold text-green-500 mb-1">
                                                      {stat.trend}
                                                   </span>
                                                </div>
                                             </div>
                                             <div
                                                className="border-circle flex align-items-center justify-content-center shadow-md"
                                                style={{
                                                   width: "3.5rem",
                                                   height: "3.5rem",
                                                   background: stat.couleur,
                                                }}
                                             >
                                                <i className={`pi ${stat.icon} text-white text-2xl`}></i>
                                             </div>
                                          </div>
                                       </Card>
                                    </div>
                                 ))}
                              </div>

                              <Card className="shadow-2 border-round-xl mb-4">
                                 <div className="flex align-items-center justify-content-between mb-4">
                                    <h3 className="text-xl font-bold text-900 m-0">Demandes récentes</h3>
                                    <Button
                                       label="Voir tout"
                                       link
                                       className="text-green-600 font-semibold"
                                       onClick={() => setActiveTab("demandes")}
                                    />
                                 </div>
                                 <div className="space-y-3">
                                    {demandees.slice(0, 3).map((demande, index) => (
                                       <div
                                          key={index}
                                          className="p-3 border-round-lg border-1 surface-border hover:shadow-2 transition-all cursor-pointer"
                                       >
                                          <div className="flex align-items-center justify-content-between mb-3">
                                             <div className="flex align-items-center gap-3">
                                                <div className="bg-blue-100 text-blue-600 p-2 border-round">
                                                   <i className="pi pi-file-edit"></i>
                                                </div>
                                                <div>
                                                   <h4 className="font-semibold text-900 m-0">
                                                      {demande.CODE_DEMANDE}
                                                   </h4>
                                                   <p className="text-sm text-600 m-0">
                                                      {demande.type_agrement?.DESCRIPTION}
                                                   </p>
                                                </div>
                                             </div>
                                             <Tag
                                                value={demande.statut?.DESCRIPTION}
                                                severity={getStatutSeverity(demande.statut)}
                                             />
                                          </div>
                                          <div className="flex align-items-center justify-content-between">
                                             <span className="text-sm text-600">
                                                {moment(demande.DATE_SAVE).format("DD/MM/YYYY")}
                                             </span>
                                          </div>
                                       </div>
                                    ))}
                                 </div>
                              </Card>
                           </div>
                        )}

                        {/* Mes Demandes Tab */}
                        {activeTab === "demandes" && (
                           <div className="space-y-4 pr-2">
                              <div className="flex align-items-center justify-content-between">
                                 <h2 className="text-3xl font-bold text-900 m-0">Mes demandes</h2>
                                 <Button
                                    label="Nouvelle demande"
                                    icon="pi pi-plus"
                                    className="bg-green-600 border-green-600 shadow-lg"
                                    onClick={showRequerantModal}
                                 />
                              </div>

                              <Card className="shadow-2 border-round-xl mt-4">
                                 <div className="flex gap-3 mb-4">
                                    <span className="p-input-icon-left flex-1">
                                       <i className="pi pi-search text-600" />
                                       <InputText
                                          value={searchValue}
                                          onChange={(e) => setSearchValue(e.target.value)}
                                          placeholder="Rechercher une demande..."
                                          className="w-full"
                                       />
                                    </span>
                                    <Dropdown
                                       value={selectedStatut}
                                       options={statutOptions}
                                       onChange={(e) => setSelectedStatut(e.value)}
                                       placeholder="Filtrer par statut"
                                       className="min-w-12rem"
                                    />
                                 </div>

                                 <DataTable
                                    value={filteredDemandes}
                                    paginator
                                    rows={5}
                                    className="p-datatable-striped shadow-1"
                                    rowClassName="cursor-pointer"
                                    loading={loading}
                                 >
                                    <Column
                                       field="id"
                                       header="Référence"
                                       sortable
                                       body={(item) => {
                                          return <span>{item?.CODE_DEMANDE}</span>
                                       }}
                                    />
                                    <Column
                                       field="type"
                                       header="Type de demande"
                                       sortable
                                       body={(item) => {
                                          return <span>{item?.type_agrement?.DESCRIPTION}</span>
                                       }}
                                    />
                                    <Column
                                       field="processus"
                                       header="Processus"
                                       sortable
                                       body={(item) => {
                                          return (
                                             <div style={{ textTransform: "lowercase" }}>
                                                <div>{item?.processus?.DESCRIPTION}</div>
                                             </div>
                                          )
                                       }}
                                    />
                                    <Column
                                       field="etapes"
                                       header="Etape"
                                       sortable
                                       body={(item) => {
                                          return (
                                             <div style={{ textTransform: "lowercase" }}>
                                                <div>{item?.etapes?.DESCRIPTION}</div>
                                             </div>
                                          )
                                       }}
                                    />

                                    <Column
                                       field="statut"
                                       header="Statut"
                                       body={statutBodyTemplate}
                                       sortable
                                       style={{ minWidth: "200px" }}
                                    />
                                    <Column
                                       field="date"
                                       header="Date"
                                       sortable
                                       body={(item) => {
                                          return <span>{moment(item?.DATE_SAVE).format("DD/MM/YYYY")}</span>
                                       }}
                                    />
                                    <Column header="Actions" body={actionsBodyTemplate} style={{ width: "80px" }} />
                                 </DataTable>
                              </Card>
                           </div>
                        )}

                        {/* Certificats Tab */}
                        {activeTab === "documents" && (
                           <div className="space-y-4 pr-2">
                              <div className="flex align-items-center justify-content-between">
                                 <h2 className="text-3xl font-bold text-900 m-0">Mes certificats</h2>
                                 <Button
                                    label="Actualiser"
                                    icon="pi pi-refresh"
                                    className="bg-green-600 border-green-600 shadow-lg"
                                    onClick={fetchCertificats}
                                    loading={loadingCertificats}
                                 />
                              </div>

                              <Card className="shadow-2 border-round-xl mt-3">
                                 <div className="mb-4">
                                    <span className="p-input-icon-left w-full">
                                       <i className="pi pi-search text-600" />
                                       <InputText placeholder="Rechercher un certificat..." className="w-full" />
                                    </span>
                                 </div>

                                 {loadingCertificats ? (
                                    <div className="text-center p-4">
                                       <i className="pi pi-spin pi-spinner text-2xl text-green-600"></i>
                                       <p className="mt-2 text-600">Chargement des certificats...</p>
                                    </div>
                                 ) : certificats.length > 0 ? (
                                    <div className="space-y-2">
                                       {certificats.map((certificat, index) => certificatTemplate(certificat))}
                                    </div>
                                 ) : (
                                    <div className="text-center p-6">
                                       <i className="pi pi-file-pdf text-4xl text-gray-300 mb-3"></i>
                                       <h4 className="text-900 font-semibold mb-2">Aucun certificat trouvé</h4>
                                       <p className="text-600 mb-4">
                                          Vous n'avez pas encore de certificats disponibles.
                                       </p>
                                       <Button
                                          label="Faire une demande"
                                          icon="pi pi-plus"
                                          className="bg-green-600 border-green-600"
                                          onClick={showRequerantModal}
                                       />
                                    </div>
                                 )}
                              </Card>
                           </div>
                        )}

                        {/* Profil Tab */}
                        {activeTab === "profil" && (
                           <div className="space-y-4 pr-2">
                              <div className="flex align-items-center justify-content-between">
                                 <h2 className="text-3xl font-bold text-900 m-0">Mon profil</h2>
                                 <Button
                                    label="Modifier"
                                    icon="pi pi-pencil"
                                    className="bg-green-600 border-green-600"
                                    onClick={() => setEditProfileModal(true)}
                                 />
                              </div>

                              <Card className="shadow-2 border-round-xl">
                                 <div className="grid">
                                    <div className="col-12 md:col-6">
                                       <div className="p-3 border-1 surface-border border-round-lg mb-3">
                                          <div className="flex align-items-center gap-2">
                                             <i className="pi pi-user text-green-600"></i>
                                             <span className="font-semibold">
                                                {users?.NOM} {users?.PRENOM}
                                             </span>
                                          </div>
                                       </div>
                                       <div className="p-3 border-1 surface-border border-round-lg mb-3">
                                          <div className="flex align-items-center gap-2">
                                             <i className="pi pi-envelope text-green-600"></i>
                                             <span className="font-semibold">{users?.EMAIL}</span>
                                          </div>
                                       </div>
                                    </div>
                                    <div className="col-12 md:col-6">
                                       <div className="p-3 border-1 surface-border border-round-lg mb-3">
                                          <div className="flex align-items-center gap-2">
                                             <i className="pi pi-phone text-green-600"></i>
                                             <span className="font-semibold">{users?.TELEPHONE}</span>
                                          </div>
                                       </div>
                                       <div className="p-3 border-1 surface-border border-round-lg mb-3">
                                          <div className="flex align-items-center gap-2">
                                             <i className="pi pi-map-marker text-green-600"></i>
                                             <span className="font-semibold">{users?.ADRESSE || "Non renseignée"}</span>
                                          </div>
                                       </div>
                                    </div>
                                 </div>

                                 <Divider />

                                 <h4 className="text-lg font-bold mb-3">Informations du compte</h4>
                                 <Card className="bg-green-50 border-green-200">
                                    <p className="text-green-700 font-semibold m-0 mb-2">Compte utilisateur</p>
                                    <p className="text-sm text-gray-600 m-0">
                                       Compte vérifié avec accès complet aux services
                                    </p>
                                 </Card>
                              </Card>
                           </div>
                        )}
                        {activeTab === "view-demande" && (
                           <div className="main-content pr-2">
                              <Button
                                 icon="pi pi-arrow-left"
                                 label="Retour à mes demandes"
                                 className="mb-3 bg-green-600 border-green-600"
                                 onClick={handleBackToList}
                              />

                              {viewMode === "details" && selectedDemandeId && (
                                 <DemandeDetailsPage demandeId={selectedDemandeId} onBack={handleBackToList} />
                              )}

                              {viewMode === "traitement" && selectedDemandeId && (
                                 <TraitementDossier demandeId={selectedDemandeId} onBack={handleBackToList} />
                              )}
                           </div>
                        )}
                     </div>
                  </div>
               </div>
            </div>
         </div>

         {/* Modal de modification du profil */}
         <Dialog
            header="Modifier mon profil"
            visible={editProfileModal}
            style={{ width: "500px" }}
            onHide={() => setEditProfileModal(false)}
         >
            <div className="p-fluid">
               <div className="field">
                  <label htmlFor="nom">Nom</label>
                  <InputText
                     id="nom"
                     value={profileForm.nom}
                     onChange={(e) => setProfileForm({ ...profileForm, nom: e.target.value })}
                  />
               </div>

               <div className="field">
                  <label htmlFor="prenom">Prénom</label>
                  <InputText
                     id="prenom"
                     value={profileForm.prenom}
                     onChange={(e) => setProfileForm({ ...profileForm, prenom: e.target.value })}
                  />
               </div>

               <div className="field">
                  <label htmlFor="email">Email</label>
                  <InputText
                     id="email"
                     value={profileForm.email}
                     onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                  />
               </div>

               <div className="field">
                  <label htmlFor="telephone">Téléphone</label>
                  <InputText
                     id="telephone"
                     value={profileForm.telephone}
                     onChange={(e) => setProfileForm({ ...profileForm, telephone: e.target.value })}
                  />
               </div>

               <div className="field">
                  <label htmlFor="adresse">Adresse</label>
                  <InputText
                     id="adresse"
                     value={profileForm.adresse}
                     onChange={(e) => setProfileForm({ ...profileForm, adresse: e.target.value })}
                  />
               </div>

               <Divider />

               <h4>Changer le mot de passe</h4>

               <div className="field">
                  <label htmlFor="currentPassword">Mot de passe actuel</label>
                  <Password
                     id="currentPassword"
                     value={profileForm.currentPassword}
                     onChange={(e) => setProfileForm({ ...profileForm, currentPassword: e.target.value })}
                     feedback={false}
                  />
               </div>

               <div className="field">
                  <label htmlFor="newPassword">Nouveau mot de passe</label>
                  <Password
                     id="newPassword"
                     value={profileForm.newPassword}
                     onChange={(e) => setProfileForm({ ...profileForm, newPassword: e.target.value })}
                  />
               </div>

               <div className="field">
                  <label htmlFor="confirmPassword">Confirmer le mot de passe</label>
                  <Password
                     id="confirmPassword"
                     value={profileForm.confirmPassword}
                     onChange={(e) => setProfileForm({ ...profileForm, confirmPassword: e.target.value })}
                     feedback={false}
                  />
               </div>

               <div className="flex justify-content-end gap-2 mt-4">
                  <Button
                     label="Annuler"
                     icon="pi pi-times"
                     className="p-button-text"
                     onClick={() => setEditProfileModal(false)}
                  />
                  <Button
                     label="Enregistrer"
                     icon="pi pi-check"
                     className="bg-green-600 border-green-600"
                     onClick={updateProfile}
                  />
               </div>
            </div>
         </Dialog>

         <DossierModal
            visible={requerantModal}
            setVisible={setRequerantModal}
            fetchDossiers={fetchDemandes}
            datadone={0}
         />

         <style jsx>{`
            .active-menu-item {
               background: linear-gradient(135deg, #10b981, #059669) !important;
               color: white !important;
               border-radius: 8px;
               margin: 2px 0;
            }

            .active-menu-item .p-menuitem-icon {
               color: white !important;
            }

            .active-menu-item .p-menuitem-text {
               color: white !important;
               font-weight: 600;
            }

            .custom-scrollbar {
               scrollbar-width: none;
               -ms-overflow-style: none;
            }

            .custom-scrollbar::-webkit-scrollbar {
               display: none;
               width: 0;
               height: 0;
            }

            .custom-scrollbar {
               -webkit-overflow-scrolling: touch;
            }
         `}</style>
      </>
   )
}
