/* eslint-disable react-hooks/exhaustive-deps */
import {useEffect, useState } from "react"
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
import { Dropdown } from "bootstrap"

const initialForm = {
    Description: "",
    id_categorie: "",
    prix_unitaire: "",
    images: ""
   
}

export default function NewProduitPage() {
   const dispacth = useDispatch()
   const [data, handleChange, setData, setValue] = useForm(initialForm)
   const [isSubmitting, setIsSubmitting] = useState(false)
   const navigate = useNavigate()
   const [categorie, setCategorie] = useState([])

   const { hasError, getError, setErrors, checkFieldData, isValidate, setError } = useFormErrorsHandle(data, {
      Description: {
         required: true,
         alpha: true,
         length: [2, 50],
      },
      id_categorie: {
         required: true,
         number: true,
         length: [2, 50],
      },
      prix_unitaire: {
        required: true,
        number: true,
        length: [1, 8]
      },
      Image: {
         required: true,
         image: 4000000,
      },
   })

   //Fetch profile for dropdown(foreign key source)
      useEffect(() => {
         const fetchCategorie = async() => {
            try{
               const res = await fetchApi("/categorie")
               setCategorie(res.result || res);
   
            } catch (error){
               console.error("erreur lors du chargement des categorie", error);
            }
         };
         fetchCategorie();
      }, []); 

   const handleSubmit = async (e) => {
      try {
         e.preventDefault()
         if (!isValidate()) return false
         setIsSubmitting(true)
         const form = new FormData()
         form.append("Description", data.Description)
         form.append("id_categorie", data.id_categorie)
         form.append("prix_unitaire", data.prix_unitaire)
         form.append("Image", data.Image)
         await fetchApi("/produit/create", {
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
         navigate("/produit")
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
         ]),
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
               <h1 className="mb-3">NEW produit</h1>
               <hr className="w-100" />
            </div>
            <form className="form w-75 mt-5" onSubmit={handleSubmit}>
               <div className="form-group col-sm">
                  <div className="row">
                     <div className="col-md-4">
                        <label htmlFor="Description" className="label mb-1">
                           Description
                        </label>
                     </div>
                     <div className="col-sm">
                        <InputText
                           autoFocus
                           type="text"
                           placeholder="Ecrire le nom"
                           id=" Description"
                           name=" Description"
                           value={data.Description}
                           onChange={handleChange}
                           onBlur={checkFieldData}
                           className={`w-100 is-invalid ${hasError(" Description") ? "p-invalid" : ""}`}
                        />
                        <div className="invalid-feedback" style={{ minHeight: 21, display: "block" }}>
                           {hasError(" Description") ? getError("Description") : ""}
                        </div>
                     </div>
                  </div>
               </div>
               <div className="form-group col-sm mt-5">
                  <div className="row">
                     <div className="col-md-4">
                        <label htmlFor="id_categorie" className="label mb-1">
                           Categorie
                        </label>
                     </div>
                     <div className="col-sm">
                        <Dropdown
                           type="text"
                           placeholder="Ecrire le prenom"
                           name=" id_categorie"
                           value={data.id_categorie}
                           options={categorie.map((p) => ({
                              label: p.Description,
                              value: p.id_profile,
                           }))}
                           onChange={handleChange}
                           onBlur={checkFieldData}
                           className={`w-100 is-invalid ${hasError(" id_categorie") ? "p-invalid" : ""}`}
                        />
                        <div className="invalid-feedback" style={{ minHeight: 21, display: "block" }}>
                           {hasError(" id_categorie") ? getError(" id_categorie") : ""}
                        </div>
                     </div>
                  </div>
               </div>

               <div className="form-group col-sm mt-5">
                  <div className="row">
                     <div className="col-md-4">
                        <label htmlFor="prix_unitaire" className="label mb-1">
                           prix_unitaire
                        </label>
                     </div>
                     <div className="col-sm">
                        <InputText
                           type="text"
                           placeholder="Ecrire le email"
                           name="prix_unitaire"
                           value={data.prix_unitaire}
                           onChange={handleChange}
                           onBlur={checkFieldData}
                           className={`w-100 is-invalid ${hasError("prix_unitaire") ? "p-invalid" : ""}`}
                        />
                        <div className="invalid-feedback" style={{ minHeight: 21, display: "block" }}>
                           {hasError("prix_unitaire") ? getError("prix_unitaire") : ""}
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
