import { lazy } from "react"
import { Route } from "react-router-dom"
const addcategoriepage = lazy(() =>import("../../pages/categorie/AddCategoriePage"))
const editcategoriepage = lazy(() =>import("../../pages/categorie/EditCategoriePage"))
const categorielistpage = lazy(() =>import("../../pages/categorie/CategorieListPage"))

export const categorie_routes_items = {
   Add_categorie: {
    path: "categorie/add",
    name: "ajouter un utilisateur",
    component: addcategoriepage,
   },
   Edit_categorie: {
      path: "categorie/edit/:idcategorie",
      name: "Modifier l'utilisateur",
      component: editcategoriepage, 
   },
   list_categorie:{
      path: "categorie", 
      name: "categorie",
      component: categorielistpage,
   }
}
var categorie_routes = []
for (let key in categorie_routes_items) {
   const route = categorie_routes_items[key]
   categorie_routes.push(<Route path={route.path} Component={route.component} key={route.path} />)
}
export default categorie_routes
