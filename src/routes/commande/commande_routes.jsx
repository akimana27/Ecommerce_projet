import { lazy } from "react"
import { Route } from "react-router-dom"
const addcommandepage = lazy(() =>import("../../pages/commande/NewCommandePage"))
const editcommandepage = lazy(() =>import("../../pages/commande/EditCommandePage"))
const commandelistpage = lazy(() =>import("../../pages/commande/CommandeListPage"))

export const commande_routes_items = {
   Add_commande: {
    path: "commande/add",
    name: "ajouter un utilisateur",
    component: addcommandepage,
   },
   Edit_commande: {
      path: "commande/edit/:idcommande",
      name: "Modifier l'utilisateur",
      component: editcommandepage, 
   },
   list_commande:{
      path: "categorie", 
      name: "categorie",
      component: commandelistpage,
   }
}
var commande_routes = []
for (let key in commande_routes_items) {
   const route = commande_routes_items[key]
   commande_routes.push(<Route path={route.path} Component={route.component} key={route.path} />)
}
export default commande_routes
