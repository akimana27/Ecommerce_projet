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

const initialForm = {
    Description: ""
}

export default function AddProfilePage() {
   const dispacth = useDispatch()
   const [data, handleChange, setData ]= useForm(initialForm)
   /*const [provinces, setProvinces] = useState([])
   const [communes, setCommunes] = useState([])
   const [zones, setZones] = useState([])
   const [collines, setCollines] = useState([])*/

   const [isSubmitting, setIsSubmitting] = useState(false)
   const navigate = useNavigate()

   const { hasError, getError, setErrors, checkFieldData, isValidate} = useFormErrorsHandle(data, {
      Description: {
         required: true,
         alpha: true,
         length: [2, 50],
      }
   })

   const handleSubmit = async (e) => {
      try {
         e.preventDefault()
         if (!isValidate()) return false
         setIsSubmitting(true)
         const form = new FormData()
         form.append("Description", data.Description)
         await fetchApi("/profile/create", {
            method: "POST",
            body: form,
         })
         dispacth(
            setToastAction({
               severity: "success",
               summary: "Profile enregistré",
               detail: "Le profile a été enregistré avec succès",
               life: 3000,
            }),
         )
         navigate("/profile")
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
         setBreadCrumbItemsAction([
           // administration_routes_items.utilisateurs,
            //administration_routes_items.new_utilisateurs,
         ]),
      )
      return () => {
         dispacth(setBreadCrumbItemsAction([]))
      }
   }, [])

   return (
      <>
         {isSubmitting ? <Loading /> : null}
         <div className="px-4 py-3 main_content bg-white has_footer">
            <div className="">
               <h1 className="mb-3">NEW profile</h1>
               <hr className="w-100" />
            </div>
            <form className="form w-75 mt-5" onSubmit={handleSubmit}>
               <div className="form-group col-sm">
                  <div className="row">
                     <div className="col-md-4">
                        <label htmlFor="description" className="label mb-1">
                           Description
                        </label>
                     </div>
                     <div className="col-sm">
                        <InputText
                           autoFocus
                           type="text"
                           placeholder="Ecrire la description"
                           id="description"
                           name="description"
                           value={data.Description}
                           onChange={handleChange}
                           onBlur={checkFieldData}
                           className={`w-100 is-invalid ${hasError("Description") ? "p-invalid" : ""}`}
                        />
                        <div className="invalid-feedback" style={{ minHeight: 21, display: "block" }}>
                           {hasError("Description") ? getError("Description") : ""}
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
