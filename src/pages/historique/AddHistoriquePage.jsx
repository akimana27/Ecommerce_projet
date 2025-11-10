/* eslint-disable react-hooks/exhaustive-deps */
import {useEffect, useState } from "react"
import { useDispatch } from "react-redux"
import { setBreadCrumbItemsAction, setToastAction } from "../../store/actions/appActions"
import { Button } from "primereact/button"
import { useForm } from "../../hooks/useForm"
import { useFormErrorsHandle } from "../../hooks/useFormErrorsHandle"
import fetchApi from "../../helpers/fetchApi"
import { InputText } from "primereact/inputtext"
import Loading from "../../components/app/Loading"
import { useNavigate } from "react-router-dom"
import { Dropdown } from "bootstrap"


const initialForm = {
    id_commande: "",
    id_status: "",
    id_user: "",
    date_validation: ""
   
}

export default function AddHistoriquePage() {
   const dispacth = useDispatch()
   const [data, handleChange, setData] = useForm(initialForm)
   const [isSubmitting, setIsSubmitting] = useState(false)
   const navigate = useNavigate()

   const [commande, setCommande] = useState([])
  const [user, setUser] = useState([])
  const [statuse, setStatuse] = useState([])

   const { hasError, getError, setErrors, checkFieldData, isValidate} = useFormErrorsHandle(data, {
      id_commande: {
         required: true,
         number: true,
         length: [2, 50],
      },
      id_user: {
         required: true,
         number: true,
         length: [2, 50],
      },
      id_status: {
        required: true,
        number: true,
        length: [1, 8]
      },
   })

   // ✅ Load foreign key data
  useEffect(() => {
    const loadData = async () => {
      try {
        const [commandeRes, userRes, statusRes] = await Promise.all([
          fetchApi("/commande"),
          fetchApi("/users"),
          fetchApi("/status"),
        ])
        setCommande(commandeRes.result || [])
        setUser(userRes.result || [])
        setStatuse(statusRes.result || [])
      } catch (error) {
        console.error("Error loading foreign key data:", error)
      }
    }
    loadData()
  }, [])

  // Automatically set date_validation to current date
  useEffect(() => {
    const now = new Date()
    const formattedDate = now.toISOString().slice(0, 19).replace("T", " ")
    setData((prev) => ({ ...prev, date_validation: formattedDate }))
  }, [])

   const handleSubmit = async (e) => {
      try {
         e.preventDefault()
         if (!isValidate()) return false
         setIsSubmitting(true)
         const form = new FormData()
         form.append("id_commande", data.id_commande)
         form.append("id_user", data.id_user)
         form.append("id_status", data.id_status)
         await fetchApi("/historique/create", {
            method: "POST",
            body: form,
         })
         dispacth(
            setToastAction({
               severity: "success",
               summary: "Utilisateur enregistré",
               detail: "L'utilisateur a été enregistré avec succès",
               life: 3000,
            }),
         )
         navigate("/historique")
      } catch (error) {
         console.log(error)
         if (error.httpStatus == "UNPROCESSABLE_ENTITY") {
            setErrors(error.result)
         } else {
            dispacth(
               setToastAction({
                  severity: "error",
                  summary: "Erreur du système",
                  detail: "Erreur du système, réessayez plus tard",
                  life: 3000,
               }),
            )
         }
      } finally {
         setIsSubmitting(false)
      }
   }

   useEffect(() => {
      dispacth(
         setBreadCrumbItemsAction([]),
      )
      return () => {
         dispacth(setBreadCrumbItemsAction([]))
      }
   }, [])

   useEffect(() => {
      if (data.Image) {
         checkFieldData({ target: { name: "Image" } })
      }
   }, [data.image])
   return (
      <>
         {isSubmitting ? <Loading /> : null}
         <div className="px-4 py-3 main_content bg-white has_footer">
            <div className="">
               <h1 className="mb-3">NEW historique</h1>
               <hr className="w-100" />
            </div>
            <form className="form w-75 mt-5" onSubmit={handleSubmit}>
               <div className="form-group col-sm">
                  <div className="row">
                     <div className="col-md-4">
                        <label htmlFor="commande" className="label mb-1">
                           commande
                        </label>
                     </div>
                     <div className="col-sm">
                        <Dropdown
              value={data.id_commande}
              options={commande.map((c) => ({
                label: `Commande #${c.id_commande}`,
                value: c.id_commande,
              }))}
              onChange={handleChange}
              name="id_commande"
              placeholder="Sélectionner une commande"
              className={`w-100 ${hasError("id_commande") ? "p-invalid" : ""}`}
            />
            <div className="invalid-feedback" style={{ minHeight: 21 }}>
              {hasError("id_commande") ? getError("id_commande") : ""}
                        </div>
                     </div>
                  </div>
               </div>
               <div className="form-group col-sm mt-5">
                  <div className="row">
                     <div className="col-md-4">
                        <label htmlFor="prenom" className="label mb-1">
                           User 
                        </label>
                     </div>
                     <div className="col-sm">
                        <Dropdown
              value={data.id_user}
              options={user.map((u) => ({
                label: u.nom || u.username || `User #${u.id_user}`,
                value: u.id_user,
              }))}
              onChange={handleChange}
              name="id_user"
              placeholder="Sélectionner un utilisateur"
              className={`w-100 ${hasError("id_user") ? "p-invalid" : ""}`}
            />
            <div className="invalid-feedback" style={{ minHeight: 21 }}>
              {hasError("id_user") ? getError("id_user") : ""}
                        </div>
                     </div>
                  </div>
               </div>

               <div className="form-group col-sm mt-5">
                  <div className="row">
                     <div className="col-md-4">
                        <label htmlFor="status" className="label mb-1">
                          Status
                        </label>
                     </div>
                     <div className="col-sm">
                        <Dropdown
              value={data.id_status}
              options={statuse.map((s) => ({
                label: s.Description,
                value: s.id_status,
              }))}
              onChange={handleChange}
              name="id_status"
              placeholder="Sélectionner un status"
              className={`w-100 ${hasError("id_status") ? "p-invalid" : ""}`}
            />
            <div className="invalid-feedback" style={{ minHeight: 21 }}>
              {hasError("id_status") ? getError("id_status") : ""}
                        </div>
                     </div>
                  </div>
               </div>

               <div className="form-group col-sm mt-5">
                  <div className="row">
                     <div className="col-md-4">
                        <label htmlFor="Date" className="label mb-1">
                           Date de validation
                        </label>
                     </div>
                     <div className="col-sm">
                        <InputText
                           type="text"
                           placeholder="Ecrire le MOT DE PASSE"
                           name="Adresse"
                           value={data.date_validation}
                           onChange={handleChange}
                           onBlur={checkFieldData}
                           className={`w-100 is-invalid ${hasError("Adresse") ? "p-invalid" : ""}`}
                        />
                        <div className="invalid-feedback" style={{ minHeight: 21, display: "block" }}>
                           {hasError("Adresse") ? getError("Adresse") : ""}
                        </div>
                     </div>
                  </div>
               </div>

               <div className="form-group col-sm mt-5">
                  <div className="row">
                     <div className="col-md-4">
                        <label htmlFor="Telephone" className="label mb-1">
                           Telephone
                        </label>
                     </div>
                     <div className="col-sm">
                        <InputText
                           type="text"
                           placeholder="Ecrire le id_profile"
                           name="Telephone"
                           value={data.Telephone}
                           onChange={handleChange}
                           onBlur={checkFieldData}
                           className={`w-100 is-invalid ${hasError("Telephone") ? "p-invalid" : ""}`}
                        />
                        <div className="invalid-feedback" style={{ minHeight: 21, display: "block" }}>
                           {hasError("Telephone") ? getError("Telephone") : ""}
                        </div>
                     </div>
                  </div>
               </div>

               <div
                  style={{ position: "absolute", bottom: 0, right: 0 }}
                  className="w-100 d-flex justify-content-end shadow-4 pb-3 pr-5 bg-white"
               >
                  <Button
                     label="Reinitialiser"
                     type="reset"
                     outlined
                     className="mt-3"
                     size="small"
                     onClick={(e) => {
                        e.preventDefault()
                        setData(initialForm)
                        setErrors({})
                     }}
                  />
                  <Button
                     label="Envoyer"
                     type="submit"
                     className="mt-3 ml-3"
                     size="small"
                     disabled={!isValidate() || isSubmitting}
                  />
               </div>
            </form>
         </div>
      </>
   )
}
