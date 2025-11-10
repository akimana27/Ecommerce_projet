import { lazy } from "react"
import { Route } from "react-router-dom"
const addproduitpage = lazy(() =>import("../../pages/produit/NewProduitPage"))
const editproduitpage = lazy(() =>import("../../pages/produit/EditProduitPage"))
const produitlistpage = lazy(() =>import("../../pages/produit/ProduitListPage"))

export const produit_routes_items = {
   Add_User: {
    path: "produit/add",
    name: "ajouter un utilisateur",
    component: addproduitpage,
   },
   Edit_User: {
      path: "produit/edit/:idproduit",
      name: "Modifier l'utilisateur",
      component: editproduitpage, 
   },
   list_user:{
      path: "produit", 
      name: "produit",
      component: produitlistpage,
   }
}
var produit_routes = []
for (let key in produit_routes_items) {
   const route = produit_routes_items[key]
   produit_routes.push(<Route path={route.path} Component={route.component} key={route.path} />)
}
export default produit_routes
