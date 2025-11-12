import React, { useState } from "react"
import { Card } from "primereact/card"
import { Button } from "primereact/button"
import { Menubar } from "primereact/menubar"
import { TabMenu } from "primereact/tabmenu"
import { Panel } from "primereact/panel"
import { Divider } from "primereact/divider"
import { Tag } from "primereact/tag"
import { Badge } from "primereact/badge"
import { Avatar } from "primereact/avatar"
import { AvatarGroup } from "primereact/avatargroup"
import "primereact/resources/primereact.min.css"
import "primeicons/primeicons.css"
import LoginPage from "../welcome/LoginPage"
import RequerentForm from "./components/RequerantFom"

const Site = () => {
   const [activeSection, setActiveSection] = useState("login")
    const [showForm, setShowForm] = useState(false) // false = login, true = requérant
    
    const toggleForm = () => {
        setShowForm(!showForm)
    }

   const menuItems = [
      { label: "Accueil", icon: "pi pi-home", command: () => setActiveSection("accueil") },
      { label: "Le Ministère", icon: "pi pi-building", command: () => setActiveSection("ministere") },
      { label: "Organisation", icon: "pi pi-sitemap", command: () => setActiveSection("organisation") },
      { label: "Directions Nationales", icon: "pi pi-map-marker", command: () => setActiveSection("directions") },
      { label: "Services d'Appui", icon: "pi pi-cog", command: () => setActiveSection("services") },
      { label: "Projets & Programmes", icon: "pi pi-chart-line", command: () => setActiveSection("projets") },
      { label: "Faire une demande", icon: "pi pi-file-edit", command: () => setActiveSection("demarches") },
      { label: "Publications", icon: "pi pi-book", command: () => setActiveSection("publications") },
      { label: "Connectez-vous", icon: "pi pi-user", command: () => setActiveSection("login") },
   ]

   const quickServices = [
      { label: "Services", icon: "pi pi-book", command: () => setActiveSection("demarches") },
      { label: "Formations", icon: "pi pi-graduation-cap" },
      { label: "Investissements", icon: "pi pi-briefcase" },
      { label: "Données", icon: "pi pi-chart-bar", command: () => setActiveSection("publications") },
      { label: "Conseil Agricole", icon: "pi pi-users" },
      { label: "Documentation", icon: "pi pi-file-pdf", command: () => setActiveSection("publications") },
   ]

   const projetsPrioritaires = [
      { title: "🌾 PDAIG", description: "Projet de Développement Agricole Intégré de la Guinée" },
      {
         title: "🚜 PDRI-RHF",
         description: "Projet de Développement Rural Intégré pour la Relance de l'Horticulture et Forages en Guinée",
      },
      { title: "🌊 SARITEM", description: "Systèmes d'Activités Rizicoles en Territoire de Mangrove" },
      {
         title: "🌱 PATAG-EJ",
         description:
            "Projet d'Appui à la Transformation de l'Agriculture Guinéenne et l'Entrepreneuriat Agricole des Jeunes",
      },
   ]

   const directionsNationales = [
      {
         title: "🌾 Direction Nationale de l'Agriculture (DNA)",
         description:
            "Élaboration et mise en œuvre de la politique agricole, promotion des cultures vivrières et de rente, certification des semences, appui aux producteurs.",
         contact: "dna@magel.gov.gn",
      },
      {
         title: "🐄 Direction Nationale des Services Vétérinaires (DNSV)",
         description:
            "Santé animale, contrôle sanitaire, surveillance épidémiologique, certification vétérinaire, lutte contre les zoonoses.",
         contact: "dnsv@magel.gov.gn",
      },
      {
         title: "🚜 Direction Nationale du Génie Rural (DNGR)",
         description:
            "Aménagements hydro-agricoles, équipements ruraux, infrastructures agricoles, mécanisation du secteur agricole.",
         contact: "dngr@magel.gov.gn",
      },
      {
         title: "🏞️ Direction Nationale du Foncier Rural (DNFR)",
         description: "Gestion du foncier rural, sécurisation des terres agricoles, code rural, cadastre rural.",
         contact: "dnfr@magel.gov.gn",
      },
      {
         title: "🌿 Direction Nationale de la Protection des Végétaux (DNPVDS)",
         description:
            "Contrôle phytosanitaire, protection des cultures, homologation et gestion des pesticides, certification phytosanitaire pour import/export.",
         contact: "dnpvds@magel.gov.gn",
      },
      {
         title: "🐓 Direction de la Production Animale",
         description:
            "Développement de l'élevage, amélioration des races, alimentation animale, gestion des systèmes pastoraux.",
         contact: "production.animale@magel.gov.gn",
      },
   ]

   const servicesAppui = [
      {
         title: "📈 Bureau de Stratégie et de Développement (BSD)",
         description:
            "Planification stratégique, suivi-évaluation externe des projets, élaboration des programmes sectoriels et coordination.",
         contact: "bsd@magel.gov.gn",
      },
      {
         title: "🔍 Inspection Générale des Services (IGS)",
         description: "Audit interne, contrôle de gestion, inspection des services déconcentrés et des projets.",
         contact: "igs@magel.gov.gn",
      },
      {
         title: "👥 Division des Ressources Humaines (DRH)",
         description: "Gestion du personnel, formation des cadres, carrières, administration du personnel.",
         contact: "drh@magel.gov.gn",
      },
      {
         title: "💰 Division des Affaires Financières (DAF)",
         description: "Gestion budgétaire, comptabilité, passation des marchés, contrôle financier.",
         contact: "daf@magel.gov.gn",
      },
      {
         title: "📢 Service des Relations Extérieures",
         description:
            "Communication institutionnelle, relations avec les partenaires internationaux, presse et médias.",
         contact: "communication@magel.gov.gn",
      },
      {
         title: "📚 Centre National de Documentation",
         description: "Bibliothèque, archives, documentation technique, base de données sectorielles.",
         contact: "documentation@magel.gov.gn",
      },
   ]

   const footerLinks = [
      { label: "Accueil", command: () => setActiveSection("accueil") },
      { label: "Le Ministère", command: () => setActiveSection("ministere") },
      { label: "Directions Nationales", command: () => setActiveSection("directions") },
      { label: "Contact", command: () => setActiveSection("login") },
      { label: "Mentions légales", command: () => setActiveSection("publications") },
      { label: "Plan du site", command: () => setActiveSection("organisation") },
   ]

   const socialLinks = [
      { icon: "pi pi-facebook", label: "Facebook", url: "#" },
      { icon: "pi pi-twitter", label: "Twitter", url: "#" },
      { icon: "pi pi-linkedin", label: "LinkedIn", url: "#" },
      { icon: "pi pi-youtube", label: "YouTube", url: "#" },
   ]

   const startContent = (
      <div className="flex align-items-center gap-3">
         <Avatar icon="pi pi-leaf" size="large" shape="circle" className="bg-white text-green-600" />
         <div>
            <h1 className="text-white text-xl m-0">Ministère de l'Agriculture</h1>
            <div className="text-white text-sm opacity-90">République de Guinée - MA</div>
         </div>
      </div>
   )

   // Styles inline avec des objets JavaScript
   const styles = {
      heroSection: {
         background: "linear-gradient(135deg, #1a4d2e 0%, #2d7a4f 50%, #4caf50 100%)",
         borderRadius: "16px",
         color: "white",
         padding: "4rem 2rem",
         marginBottom: "3rem",
         textAlign: "center",
         boxShadow: "0 10px 40px rgba(45, 122, 79, 0.3)",
         position: "relative",
         overflow: "hidden",
      },
      serviceCard: {
         transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
         borderLeft: "4px solid #2d7a4f",
         cursor: "pointer",
         height: "100%",
         borderRadius: "12px",
         overflow: "hidden",
      },
      contactInfo: {
         fontSize: "0.9rem",
         color: "#555",
         marginTop: "1rem",
         padding: "0.75rem",
         borderRadius: "8px",
         backgroundColor: "#f0f9f4",
         border: "1px solid #d4edda",
      },
      greenBorder: {
         borderLeft: "5px solid #2d7a4f",
         borderRadius: "8px",
      },
      sectionTitle: {
         display: "flex",
         alignItems: "center",
         gap: "1rem",
         marginBottom: "2.5rem",
         marginTop: "2rem",
      },
      loginContainer: {
         display: "flex",
         justifyContent: "center",
         alignItems: "center",
         minHeight: "65vh",
         padding: "2rem",
      },
      footerLink: {
         color: "#a8e6a3",
         textDecoration: "none",
         transition: "color 0.3s ease",
         cursor: "pointer",
      },
      socialIcon: {
         fontSize: "1.5rem",
         color: "#a8e6a3",
         transition: "color 0.3s ease",
         cursor: "pointer",
      },
   }

   const renderHeroSection = () => (
      <div style={styles.heroSection}>
         <h2 className="text-4xl font-bold mb-3">Bienvenue sur le Portail du Guichet unique du MA</h2>
         <p className="text-xl mb-2">Pour une agriculture durable au service du développement de la Guinée</p>
         <p className="text-lg italic opacity-95">"L'avenir de ce pays repose sur l'agriculture"</p>
      </div>
   )

   const renderMinistreSection = () => (
      <Panel header="👩‍💼 Mariama Ciré Sylla - Ministre de l'Agriculture" className="mb-4" style={styles.greenBorder}>
         <p>
            <strong>Mission:</strong> La conception, l'élaboration, et la mise en œuvre de la politique du Gouvernement
            dans les domaines du développement agricole et de sécurité alimentaire.
         </p>
      </Panel>
   )

   const renderQuickServices = () => (
      <div className="grid mb-4">
         {quickServices.map((service, index) => (
            <div key={index} className="col-12 md:col-6 lg:col-4 xl:col-2">
               <Card
                  style={styles.serviceCard}
                  className="text-center cursor-pointer"
                  onMouseEnter={(e) => {
                     e.currentTarget.style.transform = "translateY(-5px)"
                     e.currentTarget.style.backgroundColor = "#2d7a4f"
                     e.currentTarget.style.color = "white"
                  }}
                  onMouseLeave={(e) => {
                     e.currentTarget.style.transform = "translateY(0)"
                     e.currentTarget.style.backgroundColor = ""
                     e.currentTarget.style.color = ""
                  }}
                  onClick={service.command}
               >
                  <div className="flex flex-column align-items-center gap-2">
                     <i className={`${service.icon} text-4xl text-green-600`}></i>
                     <span className="font-medium">{service.label}</span>
                  </div>
               </Card>
            </div>
         ))}
      </div>
   )

   const renderSectionTitle = (title) => (
      <div style={styles.sectionTitle}>
         <Divider layout="horizontal" className="flex-1" />
         <h2 className="text-2xl font-bold text-green-700 whitespace-nowrap">{title}</h2>
         <Divider layout="horizontal" className="flex-1" />
      </div>
   )

   const renderLoginSection = () => (
      <div style={styles.loginContainer}>
         <Card className="shadow-3 border-round-xl" style={{ width: "800px", maxWidth: "90vw" }}>
            <div className="text-center mb-4">
               <Avatar 
                  icon={showForm ? "pi pi-user-plus" : "pi pi-user"} 
                  size="xlarge" 
                  className="bg-green-100 text-green-600 mb-3" 
               />
               <h2 className="text-green-700 m-0">
                  {showForm ? "Créer un Compte" : "Connexion au Portail"}
               </h2>
               <p className="text-gray-600 mt-2">
                  {showForm ? "Inscrivez-vous pour accéder à votre espace personnel" : "Accédez à votre espace personnel"}
               </p>
            </div>

            {/* Affichage conditionnel des formulaires */}
            {!showForm ? (
               // Formulaire de login par défaut
               <div>
                  <LoginPage />
                  <div className="text-center mt-4">
                     <p className="text-sm text-gray-600">
                        Pas encore de compte ?{" "}
                        <a 
                           href="#" 
                           onClick={toggleForm} 
                           className="text-green-600 no-underline hover:underline font-medium"
                        >
                           Créer un Compte
                        </a>
                     </p>
                  </div>
               </div>
            ) : (
               // Formulaire requérant
               <div>
                  <RequerentForm setShowForm={setShowForm} />
                  <div className="text-center mt-4">
                     <p className="text-sm text-gray-600">
                        Déjà un compte ?{" "}
                        <a 
                           href="#" 
                           onClick={toggleForm} 
                           className="text-green-600 no-underline hover:underline font-medium"
                        >
                           Se connecter
                        </a>
                     </p>
                  </div>
               </div>
            )}
         </Card>
      </div>
   )

   const renderFooter = () => (
      <footer className="bg-green-900 text-white p-6 mt-8">
         <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
            <div className="grid">
               {/* Colonne 1 - Informations générales */}
               <div className="col-12 md:col-4">
                  <div className="flex align-items-center gap-3 mb-4">
                     <Avatar icon="pi pi-leaf" size="large" shape="circle" className="bg-white text-green-600" />
                     <div>
                        <h3 className="text-white text-lg m-0">Ministère de l'Agriculture</h3>
                        <div className="text-green-200 text-sm">République de Guinée</div>
                     </div>
                  </div>
                  <p className="text-green-200 mb-3">
                     Pour une agriculture durable au service du développement de la Guinée
                  </p>
                  <div className="text-green-200">
                     <p>
                        <i className="pi pi-map-marker mr-2"></i> Commune de Kaloum, Conakry
                     </p>
                     <p>
                        <i className="pi pi-phone mr-2"></i> +224 XXX XX XX XX
                     </p>
                     <p>
                        <i className="pi pi-envelope mr-2"></i> info@magel.gov.gn
                     </p>
                  </div>
               </div>

               {/* Colonne 2 - Liens rapides */}
               <div className="col-12 md:col-4">
                  <h4 className="text-white text-lg mb-4">Liens Rapides</h4>
                  <div className="grid">
                     {footerLinks.map((link, index) => (
                        <div key={index} className="col-12 lg:col-6">
                           <div
                              className="text-green-200 mb-2 cursor-pointer hover:text-white transition-colors"
                              onClick={link.command}
                              style={styles.footerLink}
                              onMouseEnter={(e) => (e.target.style.color = "white")}
                              onMouseLeave={(e) => (e.target.style.color = "#a8e6a3")}
                           >
                              <i className="pi pi-arrow-right mr-2 text-sm"></i>
                              {link.label}
                           </div>
                        </div>
                     ))}
                  </div>
               </div>

               {/* Colonne 3 - Réseaux sociaux et newsletter */}
               <div className="col-12 md:col-4">
                  <h4 className="text-white text-lg mb-4">Suivez-nous</h4>
                  <div className="flex gap-3 mb-4">
                     {socialLinks.map((social, index) => (
                        <a
                           key={index}
                           href={social.url}
                           className="p-2 bg-green-800 rounded-full hover:bg-green-700 transition-colors"
                           style={styles.socialIcon}
                           onMouseEnter={(e) => (e.target.style.color = "white")}
                           onMouseLeave={(e) => (e.target.style.color = "#a8e6a3")}
                        >
                           <i className={social.icon}></i>
                        </a>
                     ))}
                  </div>

                  <div className="mb-4">
                     <h5 className="text-white text-md mb-2">Newsletter</h5>
                     <div className="p-inputgroup">
                        <input type="text" className="p-inputtext p-component w-full" placeholder="Votre email" />
                        <Button icon="pi pi-send" className="p-button-success" />
                     </div>
                  </div>

                  <div className="text-center">
                     <Button
                        label="Portail Employés"
                        icon="pi pi-users"
                        className="p-button-outlined p-button-success w-full"
                        onClick={() => setActiveSection("login")}
                     />
                  </div>
               </div>
            </div>

            {/* Ligne de séparation */}
            <Divider className="my-4" style={{ borderColor: "#2d7a4f" }} />

            {/* Bas du footer */}
            <div className="flex flex-column md:flex-row justify-content-between align-items-center">
               <div className="text-green-200 text-sm mb-2 md:mb-0">
                  © 2025 Ministère de l'Agriculture et de l'Élevage de Guinée. Tous droits réservés.
               </div>
               <div className="flex gap-4">
                  <a href="#" className="text-green-200 hover:text-white transition-colors text-sm">
                     Politique de confidentialité
                  </a>
                  <a href="#" className="text-green-200 hover:text-white transition-colors text-sm">
                     Conditions d'utilisation
                  </a>
                  <a href="#" className="text-green-200 hover:text-white transition-colors text-sm">
                     Accessibilité
                  </a>
               </div>
            </div>
         </div>
      </footer>
   )

   return (
      <div className="min-h-screen bg-gray-50 flex flex-column">
         {/* Header avec menu blanc */}
         <div className="bg-green-700 text-white shadow-2">
            <div className="p-4">
               <div className="custom-menubar">
                  <Menubar 
                     model={menuItems} 
                     start={startContent} 
                     className="border-none"
                  />
               </div>
            </div>
         </div>

         <div className="main_content">
            {/* Main Content */}
            <main className="p-4 mt-4 flex-1" style={{ maxWidth: "1400px", margin: "0 auto", width: "100%" }}>
               {/* Accueil Section */}
               {activeSection === "accueil" && (
                  <div>
                     {renderHeroSection()}
                     {renderMinistreSection()}
                     {renderSectionTitle("Services Rapides")}
                     {renderQuickServices()}

                     {renderSectionTitle("Projets Prioritaires")}
                     <div className="grid">
                        {projetsPrioritaires.map((projet, index) => (
                           <div key={index} className="col-12 md:col-6 lg:col-3">
                              <Card
                                 title={projet.title}
                                 className="h-full shadow-2"
                                 style={{
                                    transition: "all 0.3s ease",
                                    borderLeft: "4px solid #2d7a4f",
                                 }}
                                 onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = "translateY(-5px)"
                                    e.currentTarget.style.boxShadow = "0 10px 25px rgba(0,0,0,0.15)"
                                 }}
                                 onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = "translateY(0)"
                                    e.currentTarget.style.boxShadow = ""
                                 }}
                              >
                                 <p className="m-0">{projet.description}</p>
                              </Card>
                           </div>
                        ))}
                     </div>
                  </div>
               )}

               {/* Le Ministère Section */}
               {activeSection === "ministere" && (
                  <div>
                     {renderSectionTitle("Le Ministère")}
                     <Card className="mb-4 bg-green-50" style={styles.greenBorder}>
                        <strong>Mission du Ministère:</strong>
                        <br />
                        Le Ministère de l'Agriculture a pour mission, la conception, l'élaboration, et la mise en œuvre
                        de la politique du Gouvernement dans les domaines du développement agricole et de sécurité
                        alimentaire.
                     </Card>

                     <h3 className="text-green-700 text-xl mb-3">La Ministre</h3>
                     <Panel header="👩‍💼 Mariama Ciré Sylla" className="mb-4" style={styles.greenBorder}>
                        <p>
                           <strong>Ministre de l'Agriculture et de l'Élevage</strong>
                        </p>
                        <p className="mt-3">
                           Le Ministère de l'Agriculture a pour mission, la conception, l'élaboration, et la mise en
                           œuvre de la politique du Gouvernement dans les domaines du développement agricole et de
                           sécurité alimentaire.
                        </p>
                     </Panel>

                     <div className="grid">
                        <div className="col-12 lg:col-6">
                           <Card title="🏢 Cabinet de la Ministre" className="h-full">
                              <p>
                                 Direction politique et stratégique du ministère. Coordination des actions
                                 gouvernementales en matière agricole.
                              </p>
                              <div style={styles.contactInfo}>
                                 📍 Commune de Kaloum, Conakry
                                 <br />
                                 📧 cabinet@magel.gov.gn
                              </div>
                           </Card>
                        </div>
                        <div className="col-12 lg:col-6">
                           <Card title="📊 Secrétariat Général" className="h-full">
                              <p>
                                 Coordination administrative des directions nationales, supervision des services d'appui
                                 et gestion quotidienne du ministère.
                              </p>
                              <div style={styles.contactInfo}>📧 secretariat.general@magel.gov.gn</div>
                           </Card>
                        </div>
                     </div>
                  </div>
               )}

               {/* Directions Nationales Section */}
               {activeSection === "directions" && (
                  <div>
                     {renderSectionTitle("Directions Nationales")}
                     <div className="grid">
                        {directionsNationales.map((direction, index) => (
                           <div key={index} className="col-12 lg:col-6">
                              <Card
                                 title={direction.title}
                                 className="h-full mb-3 shadow-2"
                                 style={{
                                    transition: "all 0.3s ease",
                                    borderLeft: "4px solid #2d7a4f",
                                 }}
                                 onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = "translateY(-5px)"
                                    e.currentTarget.style.boxShadow = "0 10px 25px rgba(0,0,0,0.15)"
                                 }}
                                 onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = "translateY(0)"
                                    e.currentTarget.style.boxShadow = ""
                                 }}
                              >
                                 <p>{direction.description}</p>
                                 <div style={styles.contactInfo}>📧 {direction.contact}</div>
                              </Card>
                           </div>
                        ))}
                     </div>
                  </div>
               )}

               {/* Services d'Appui Section */}
               {activeSection === "services" && (
                  <div>
                     {renderSectionTitle("Services d'Appui Centraux")}
                     <div className="grid">
                        {servicesAppui.map((service, index) => (
                           <div key={index} className="col-12 lg:col-6">
                              <Card
                                 title={service.title}
                                 className="h-full mb-3 shadow-2"
                                 style={{
                                    transition: "all 0.3s ease",
                                    borderLeft: "4px solid #2d7a4f",
                                 }}
                                 onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = "translateY(-5px)"
                                    e.currentTarget.style.boxShadow = "0 10px 25px rgba(0,0,0,0.15)"
                                 }}
                                 onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = "translateY(0)"
                                    e.currentTarget.style.boxShadow = ""
                                 }}
                              >
                                 <p>{service.description}</p>
                                 <div style={styles.contactInfo}>📧 {service.contact}</div>
                              </Card>
                           </div>
                        ))}
                     </div>
                  </div>
               )}

               {/* Section Login */}
               {activeSection === "login" && renderLoginSection()}

               {/* Autres sections */}
               {!["accueil", "ministere", "directions", "services", "login"].includes(activeSection) && (
                  <Card>
                     <h2 className="text-green-700">
                        {menuItems.find((item) => item.label.toLowerCase().includes(activeSection))?.label}
                     </h2>
                     <p>Contenu en cours de développement pour la section {activeSection}.</p>
                  </Card>
               )}
            </main>

            {/* Footer amélioré */}
            {renderFooter()}
         </div>

         {/* Styles CSS pour le menu blanc avec hover noir - ICÔNES INCLUSES */}
         <style>
            {`
            .custom-menubar .p-menubar {
               background: transparent !important;
               border: none !important;
               color: white !important;
            }

            .custom-menubar .p-menuitem-text {
               color: white !important;
            }

            .custom-menubar .p-menuitem-link {
               color: white !important;
               background: transparent !important;
            }

            .custom-menubar .p-menuitem-link .pi {
               color: white !important;
            }

            .custom-menubar .p-menuitem-link:hover {
               background: white !important;
               color: black !important;
            }

            .custom-menubar .p-menuitem-link:hover .p-menuitem-text {
               color: black !important;
            }

            .custom-menubar .p-menuitem-link:hover .pi {
               color: black !important;
            }

            .custom-menubar .p-submenu-list {
               background: #1a4d2e !important;
               border: none !important;
            }

            .custom-menubar .p-submenu-list .p-menuitem-link {
               color: white !important;
            }

            .custom-menubar .p-submenu-list .p-menuitem-link .pi {
               color: white !important;
            }

            .custom-menubar .p-submenu-list .p-menuitem-link:hover {
               background: white !important;
               color: black !important;
            }

            .custom-menubar .p-submenu-list .p-menuitem-link:hover .p-menuitem-text {
               color: black !important;
            }

            .custom-menubar .p-submenu-list .p-menuitem-link:hover .pi {
               color: black !important;
            }

            /* Pour les icônes dans le startContent */
            .custom-menubar .p-menubar-start .pi {
               color: white !important;
            }
            `}
         </style>
      </div>
   )
}

export default Site