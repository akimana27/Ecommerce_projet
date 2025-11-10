//routes/routes_provider.jsx

import { Route, Routes } from "react-router-dom"
import RootPage from "../pages/home/RootPage"
//import administration_routes from "./admin/administration_routes"
//import category_routes from "./category/category_routes"
//import product_routes from "./product/product_routes" 
import user_routes from "./user/user_routes"
import produit_routes from "./produit/produit_routes"
import categorie_routes from "./categorie/categorie_routes"
import NotFound from "../components/app/NotFound"
import { Suspense } from "react"
import SlimTopLoading from "../components/app/SlimTopLoading"
import commande_routes from "./commande/commande_routes"

export default function RoutesProvider() {
   return (
      <Suspense fallback={<SlimTopLoading />}>
         <Routes>
            <Route path="/" element={<RootPage />}></Route>
            {user_routes}
            {produit_routes}
            {categorie_routes}
            {commande_routes}
            <Route Component={NotFound} path="*" />
         </Routes>
      </Suspense>
   )
}
