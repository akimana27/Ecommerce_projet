//routes/user/user_routes.jsx

import { lazy } from "react"
import { Route } from "react-router-dom"
//const adduserpage = lazy(() =>import("../../pages/user/NewUserPage"))
const adduserpage = lazy(() =>import("../../pages/users/NewUserPage"))
const edituserpage = lazy(() =>import("../../pages/users/EditUserPage"))
const userlistpage = lazy(() =>import("../../pages/users/UserListPage"))

export const user_routes_items = {
   Add_User: {
    path: "user/add",
    name: "ajouter un utilisateur",
    component: adduserpage,
   },
   Edit_User: {
      path: "user/edit/:idUser",
      name: "Modifier l'utilisateur",
      component: edituserpage, 
   },
   list_user:{
      path: "user", 
      name: "user",
      component: userlistpage,
   }
}
var user_routes = []
for (let key in user_routes_items) {
   const route = user_routes_items[key]
   user_routes.push(<Route path={route.path} Component={route.component} key={route.path} />)
}
export default user_routes
