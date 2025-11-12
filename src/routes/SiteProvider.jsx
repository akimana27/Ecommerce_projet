import { Suspense } from "react"
import { Route, Routes } from "react-router-dom"
// import welcome_routes from "./welcome/welcome_routes"

import SlimTopLoading from "../components/app/SlimTopLoading"
import NotFound from "../components/app/NotFound"
import Site from "../pages/siteweb/Site"

export default function SitewebRoutesProvider() {
   return (
      <Suspense fallback={<SlimTopLoading />}>
         <Routes>
            <Route path="/" element={<Site />} />
            {/* {welcome_routes} */}
            <Route Component={NotFound} path="*" />
         </Routes>
      </Suspense>
   )
}
