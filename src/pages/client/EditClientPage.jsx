/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react"
import { useDispatch } from "react-redux"
import { setBreadCrumbItemsAction, setToastAction } from "../../store/actions/appActions"
import { Button } from "primereact/button"
import { useForm } from "../../hooks/useForm"
import { useFormErrorsHandle } from "../../hooks/useFormErrorsHandle"
import fetchApi from "../../helpers/fetchApi"
import { InputText } from "primereact/inputtext"
import { FileUpload } from "primereact/fileupload"
import Loading from "../../components/app/Loading"
import { useNavigate } from "react-router-dom"

const initialForm = {
   Nom: "",
   Prenom: "",
   Email: "",
   MOT_DE_PASSE: "",
   id_profile: "",
   Image: "",
}

export default function EditUserPage() {
   const dispacth = useDispatch()
   const [data, handleChange, setData, setValue] = useForm(initialForm)
   


   const [isSubmitting, setIsSubmitting] = useState(false)
   const navigate = useNavigate()

   const { hasError, getError, setErrors, checkFieldData, isValidate, setError } = useFormErrorsHandle(data, {
      Nom: {
         required: true,
         alpha: true,
         length: [2, 50],
      },
      Prenom: {
         required: true,
         alpha: true,
         length: [2, 50],
      },
      EMAIL: {
        required: true,
        email: true,
        length: [1, 8]
      },
      MOT_DE_PASSE: {
         required: true,
         length: [6, 20],
      },
      id_profile: {
         required: true,
         number: true
      },
      Image: {
         required: true,
         image: 4000000,
      },
   })

   const handleSubmit = async (e) => {
      try {
         e.preventDefault()
         if (!isValidate()) return false
         setIsSubmitting(true)
         const form = new FormData()
         form.append("Nom", data.Nom)
         form.append("Prenom", data.Prenom)
         form.append("id_profile", data.id_profile)
         form.append("MOT_DE_PASSE", data.MOT_DE_PASSE)
         form.append("Image", data.Image)
         await fetchApi(`/user/update`, {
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
         navigate("/user")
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
            //administration_routes_items.utilisateurs,
            //administration_routes_items.new_utilisateurs,
         ]),
      )
      return () => {
         dispacth(setBreadCrumbItemsAction([]))
      }
   }, [])
/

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
               <h1 className="mb-3">NEW USER</h1>
               <hr className="w-100" />
            </div>
            <form className="form w-75 mt-5" onSubmit={handleSubmit}>
               <div className="form-group col-sm">
                  <div className="row">
                     <div className="col-md-4">
                        <label htmlFor="nom" className="label mb-1">
                           Nom
                        </label>
                     </div>
                     <div className="col-sm">
                        <InputText
                           autoFocus
                           type="text"
                           placeholder="Ecrire le nom"
                           id="Nom"
                           name="Nom"
                           value={data.Nom}
                           onChange={handleChange}
                           onBlur={checkFieldData}
                           className={`w-100 is-invalid ${hasError("Nom") ? "p-invalid" : ""}`}
                        />
                        <div className="invalid-feedback" style={{ minHeight: 21, display: "block" }}>
                           {hasError("Nom") ? getError("Nom") : ""}
                        </div>
                     </div>
                  </div>
               </div>
               <div className="form-group col-sm mt-5">
                  <div className="row">
                     <div className="col-md-4">
                        <label htmlFor="prenom" className="label mb-1">
                           Prenom
                        </label>
                     </div>
                     <div className="col-sm">
                        <InputText
                           type="text"
                           placeholder="Ecrire le prenom"
                           name="Prenom"
                           value={data.Prenom}
                           onChange={handleChange}
                           onBlur={checkFieldData}
                           className={`w-100 is-invalid ${hasError("Prenom") ? "p-invalid" : ""}`}
                        />
                        <div className="invalid-feedback" style={{ minHeight: 21, display: "block" }}>
                           {hasError("Prenom") ? getError("Prenom") : ""}
                        </div>
                     </div>
                  </div>
               </div>

               <div className="form-group col-sm mt-5">
                  <div className="row">
                     <div className="col-md-4">
                        <label htmlFor="email" className="label mb-1">
                           EMAIL
                        </label>
                     </div>
                     <div className="col-sm">
                        <InputText
                           type="text"
                           placeholder="Ecrire le email"
                           name="Email"
                           value={data.Email}
                           onChange={handleChange}
                           onBlur={checkFieldData}
                           className={`w-100 is-invalid ${hasError("Email") ? "p-invalid" : ""}`}
                        />
                        <div className="invalid-feedback" style={{ minHeight: 21, display: "block" }}>
                           {hasError("Email") ? getError("Email") : ""}
                        </div>
                     </div>
                  </div>
               </div>

               <div className="form-group col-sm mt-5">
                  <div className="row">
                     <div className="col-md-4">
                        <label htmlFor="mot_de_passe" className="label mb-1">
                           MOT_DE_PASSE
                        </label>
                     </div>
                     <div className="col-sm">
                        <InputText
                           type="text"
                           placeholder="Ecrire le MOT DE PASSE"
                           name="Mot_de_passe"
                           value={data.Mot_de_passe}
                           onChange={handleChange}
                           onBlur={checkFieldData}
                           className={`w-100 is-invalid ${hasError("Mot_de_passe") ? "p-invalid" : ""}`}
                        />
                        <div className="invalid-feedback" style={{ minHeight: 21, display: "block" }}>
                           {hasError("Mot_de_passe") ? getError("Mot_de_passe") : ""}
                        </div>
                     </div>
                  </div>
               </div>

               <div className="form-group col-sm mt-5">
                  <div className="row">
                     <div className="col-md-4">
                        <label htmlFor="id_profile" className="label mb-1">
                           id_profile
                        </label>
                     </div>
                     <div className="col-sm">
                        <InputText
                           type="text"
                           placeholder="Ecrire le id_profile"
                           name="id_profile"
                           value={data.id_profile}
                           onChange={handleChange}
                           onBlur={checkFieldData}
                           className={`w-100 is-invalid ${hasError("id_profile") ? "p-invalid" : ""}`}
                        />
                        <div className="invalid-feedback" style={{ minHeight: 21, display: "block" }}>
                           {hasError("id_profile") ? getError("id_profile") : ""}
                        </div>
                     </div>
                  </div>
               </div>

               <div className="form-group mt-5">
                  <div className="row">
                     <div className="col-md-4">
                        <label htmlFor="zone" className="label mb-1">
                           Image
                        </label>
                     </div>
                     <div className="col-sm">
                        <FileUpload
                           chooseLabel="Choisir l'image"
                           cancelLabel="Annuler"
                           name="image"
                           uploadOptions={{
                              style: { display: "none" },
                           }}
                           className="p-invalid"
                           accept="Image/*"
                           maxFileSize={4000000}
                           invalidFileSizeMessageDetail="Image trop lourde(max: 4Mo)"
                           emptyTemplate={<p className="m-0">{"Glisser et déposez l'image ici."}</p>}
                           onSelect={async (e) => {
                              const file = e.files[0]
                              setValue("Image", file)
                           }}
                           onRemove={() => {
                              setError("Image", {})
                              setValue("Image", null)
                           }}
                           onClear={() => {
                              setError("Image", {})
                              setValue("Image", null)
                           }}
                        />
                        <div className="invalid-feedback" style={{ minHeight: 21, display: "block" }}>
                           {hasError("Image") ? getError("Image") : ""}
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
