import { Dialog } from "primereact/dialog"
import { useCallback, useEffect, useState } from "react"
import { useDispatch } from "react-redux"
import { Button } from "primereact/button"
import { useForm } from "../../../hooks/useForm"
import { useFormErrorsHandle } from "../../../hooks/useFormErrorsHandle"
import fetchApi from "../../../helpers/fetchApi"
import { InputText } from "primereact/inputtext"
import wait from "../../../helpers/wait"
import { useIntl } from "react-intl"
import PropTypes from "prop-types"
import { setToastAction } from "../../../store/actions/appActions"
import { FileUpload } from "primereact/fileupload"
import { Image } from "primereact/image"
import { Dropdown } from "primereact/dropdown"

const initialForm = {
   TYPE_REQUERANT: "",
   EMAIL: "",
   TELEPHONE: "",
   // NIF: "",
   NOM: "",
   PRENOM: "", // Ajout du champ prénom
   RC: "", // Ajout du champ RC
   LOGO: "",
   CNI: "",
   ADRESSE: "",
   DESCRIPTION_REQUERANT: "",
}


export default function RequerentForm({ datadone, setShowForm }) {
   const intl = useIntl()
   const dispatch = useDispatch()
   const [data, handleChange, setData, setValue] = useForm(initialForm)
   const [isSubmitting, setIsSubmitting] = useState(false)
   const [lazyState, setlazyState] = useState({
      first: 0,
      rows: 10,
      page: 1,
      sortField: null,
      sortOrder: null,
      search: "",
      filters: {
         name: { value: "", matchMode: "contains" },
         "country.name": { value: "", matchMode: "contains" },
         company: { value: "", matchMode: "contains" },
         "representative.name": { value: "", matchMode: "contains" },
      },
   })

   const { hasError, getError, setErrors, getErrors, checkFieldData, isValidate, setError } = useFormErrorsHandle(
      data,
      {
         TYPE_REQUERANT: { required: true },
         EMAIL: { required: true },
         TELEPHONE: { required: true },
         // NOM: { required: true },
         // PRENOM: { required: true }, // Validation pour le prénom
      },
      {
         // NOM: { required: "Champ obligatoire" },
         // PRENOM: { required: "Champ obligatoire" }, // Message d'erreur pour prénom
         TELEPHONE: { required: "Champ obligatoire" },
         EMAIL: { required: "Champ obligatoire" },
         TYPE_REQUERANT: { required: "Champ obligatoire" },
      },
   )

   useEffect(() => {
      if (datadone) {
         setData({
            ...data,
            EMAIL: datadone?.EMAIL,
            TELEPHONE: datadone?.TELEPHONE,
            NOM: datadone?.NOM,
            PRENOM: datadone?.PRENOM, // Récupération du prénom
            // NIF: datadone?.NIF,
            RC: datadone?.RC, // Récupération du RC
            TYPE_REQUERANT: datadone?.TYPE_REQUERANT,
         })
      } else {
         setData(initialForm)
      }
   }, [datadone, setData])

   const [propreetaire, setproprietaire] = useState()
   const [loading, setLoading] = useState(false)

   const fetchproprietaire = useCallback(async () => {
      try {
         setLoading(true)
         const baseurl = `/admin/typerequerent/all?`
         let url = baseurl
         for (let key in lazyState) {
            const value = lazyState[key]
            if (value) {
               if (typeof value == "object") {
                  url += `${key}=${JSON.stringify(value)}&`
               } else {
                  url += `${key}=${value}&`
               }
            }
         }
         const res = await fetchApi(url)
         setproprietaire(
            res.result.data.map((st) => {
               return {
                  name: st.DESCRIPTION,
                  code: st.ID_TYPE_REQUERANT,
               }
            }),
         )
      } catch (error) {
         console.log(error)
      } finally {
         setLoading(false)
      }
   }, [lazyState])

   useEffect(() => {
      fetchproprietaire()
   }, [])

   // Fonction pour vérifier si le type de requérant est 2 (Entreprise)
   const isEntreprise = () => {
      return data.TYPE_REQUERANT?.code === 2
   }

   const handleSubmit = async (e) => {
      try {
         e.preventDefault()
         if (isValidate()) {
            setIsSubmitting(true)
            const form = new FormData()
            form.append("TYPE_REQUERANT", data.TYPE_REQUERANT?.code || data.TYPE_REQUERANT)
            form.append("EMAIL", data.EMAIL)
            form.append("TELEPHONE", data.TELEPHONE)
            form.append("NOM", data.NOM)
            form.append("PRENOM", data.PRENOM) // Ajout du prénom
            form.append("CNI", data.CNI)
            form.append("ADRESSE", data.ADRESSE)
            form.append("DESCRIPTION_REQUERANT", data.DESCRIPTION_REQUERANT)
            // Ajout conditionnel des champs pour les entreprises
            if (isEntreprise()) {
               // form.append("NIF", data.NIF)
               form.append("RC", data.RC)
            }

            if (data.LOGO) {
               form.append("PHOTO_PASSPORT", data.LOGO)
               console.log("Logo added to FormData:", data.LOGO)
            }

            await fetchApi("/admin/requerant/create", {
               method: "POST",
               body: form,
            })

            dispatch(
               setToastAction({
                  severity: "success",
                  summary: "Creation du compte reussi",
                  detail: "Creation du compte  reussi avec success",
                  life: 3000,
               }),
            )

            setShowForm()
         } else {
            setErrors(getErrors())
            console.log(getErrors())
            await wait(500)
            // Scroll to the first error
            const firstErrorElement = document.querySelector(".p-invalid")
            if (firstErrorElement) {
               firstErrorElement.scrollIntoView({ behavior: "smooth", block: "center" })
            }
         }
      } catch (error) {
         console.log(error)
         if (error.httpStatus === "UNPROCESSABLE_ENTITY") {
            setErrors(error.result)
            dispatch(
               setToastAction({
                  severity: "error",
                  summary: intl.formatMessage({ id: "toast.problemeValidationdata" }),
                  detail: intl.formatMessage({ id: "toast.corrigerError" }),
                  life: 3000,
               }),
            )
         } else {
            dispatch(
               setToastAction({
                  severity: "error",
                  summary: intl.formatMessage({ id: "toast.erreursyteme" }),
                  detail: intl.formatMessage({ id: "toast.erreursytemeRessayer" }),
                  life: 3000,
               }),
            )
         }
      } finally {
         setIsSubmitting(false)
      }
   }

   return (
      <>
         <form className="form w-100 mt-5" onSubmit={handleSubmit}>
            <div className="row">
               <div className="form-group col-md-12">
                  <div className="row">
                     <div className="col-md-4">
                        <label htmlFor="profile" className="label mb-1">
                           Type requerant <span className="text-danger">*</span>
                        </label>
                     </div>
                     <div className="col-sm col-md-12">
                        <Dropdown
                           value={data.TYPE_REQUERANT}
                           options={propreetaire}
                           onChange={(e) => {
                              setValue("TYPE_REQUERANT", e.value)
                           }}
                           optionLabel="name"
                           id="TYPE_REQUERANT"
                           filter
                           filterBy="name"
                           placeholder="type requereant.."
                           emptyFilterMessage="aucun element"
                           emptyMessage="aucun element"
                           name="TYPE_REQUERANT"
                           className={`w-100 ${hasError("TYPE_REQUERANT") ? "p-invalid" : ""}`}
                           showClear
                        />
                        <div className="invalid-feedback" style={{ minHeight: 21, display: "block" }}>
                           {hasError("TYPE_REQUERANT") ? getError("TYPE_REQUERANT") : ""}
                        </div>
                     </div>
                  </div>
               </div>

               {!isEntreprise() && (
                  <>
                     <div className="form-group col-md-6">
                        <label htmlFor="NOM" className="label mb-1">
                           Nom <span className="text-danger">*</span>
                        </label>
                        <InputText
                           type="text"
                           id="NOM"
                           name="NOM"
                           value={data.NOM}
                           onChange={handleChange}
                           onBlur={checkFieldData}
                           className={`w-100 ${hasError("NOM") ? "p-invalid" : ""}`}
                        />
                        {hasError("NOM") && <div className="invalid-feedback">{getError("NOM")}</div>}
                     </div>

                     <div className="form-group col-md-6">
                        <label htmlFor="PRENOM" className="label mb-1">
                           Prénom <span className="text-danger">*</span>
                        </label>
                        <InputText
                           type="text"
                           id="PRENOM"
                           name="PRENOM"
                           value={data.PRENOM}
                           onChange={handleChange}
                           onBlur={checkFieldData}
                           className={`w-100 ${hasError("PRENOM") ? "p-invalid" : ""}`}
                        />
                        {hasError("PRENOM") && <div className="invalid-feedback">{getError("PRENOM")}</div>}
                     </div>
                  </>
               )}
               {isEntreprise() && (
                  <>
                     <div className="form-group col-md-6">
                        <label htmlFor="PRENOM" className="label mb-1">
                           Nom de l entreprise/Societe <span className="text-danger">*</span>
                        </label>
                        <InputText
                           type="text"
                           id="DESCRIPTION_REQUERANT"
                           name="DESCRIPTION_REQUERANT"
                           value={data.DESCRIPTION_REQUERANT}
                           onChange={handleChange}
                           onBlur={checkFieldData}
                           className={`w-100 ${hasError("DESCRIPTION_REQUERANT") ? "p-invalid" : ""}`}
                        />
                        {hasError("DESCRIPTION_REQUERANT") && (
                           <div className="invalid-feedback">{getError("DESCRIPTION_REQUERANT")}</div>
                        )}
                     </div>
                  </>
               )}
               <div className="form-group col-md-6">
                  <label htmlFor="EMAIL" className="label mb-1">
                     Email <span className="text-danger">*</span>
                  </label>
                  <InputText
                     type="text"
                     id="EMAIL"
                     name="EMAIL"
                     value={data.EMAIL}
                     onChange={handleChange}
                     onBlur={checkFieldData}
                     className={`w-100 ${hasError("EMAIL") ? "p-invalid" : ""}`}
                  />
                  {hasError("EMAIL") && <div className="invalid-feedback">{getError("EMAIL")}</div>}
               </div>

               {/* Affichage conditionnel des champs NIF et RC seulement pour le type 2 (Entreprise) */}
               {isEntreprise() && (
                  <>
                     {/* <div className="form-group col-md-6">
                        <label htmlFor="NIF" className="label mb-1">
                           NIF <span className="text-danger">*</span>
                        </label>
                        <InputText
                           type="text"
                           id="NIF"
                           name="NIF"
                           value={data.NIF}
                           onChange={handleChange}
                           onBlur={checkFieldData}
                           className={`w-100 ${hasError("NIF") ? "p-invalid" : ""}`}
                        />
                        {hasError("NIF") && <div className="invalid-feedback">{getError("NIF")}</div>}
                     </div> */}

                     <div className="form-group col-md-6">
                        <label htmlFor="RC" className="label mb-1">
                           RCCM <span className="text-danger">*</span>
                        </label>
                        <InputText
                           type="text"
                           id="RC"
                           name="RC"
                           value={data.RC}
                           onChange={handleChange}
                           onBlur={checkFieldData}
                           className={`w-100 ${hasError("RC") ? "p-invalid" : ""}`}
                        />
                        {hasError("RC") && <div className="invalid-feedback">{getError("RC")}</div>}
                     </div>
                  </>
               )}

               {!isEntreprise() ? (
                  <div className="form-group col-md-6">
                     <label htmlFor="CNI" className="label mb-1">
                        CNI <span className="text-danger">*</span>
                     </label>
                     <InputText
                        type="text"
                        id="CNI"
                        name="CNI"
                        value={data.CNI}
                        onChange={handleChange}
                        onBlur={checkFieldData}
                        className={`w-100 ${hasError("CNI") ? "p-invalid" : ""}`}
                     />
                     {hasError("CNI") && <div className="invalid-feedback">{getError("CNI")}</div>}
                  </div>
               ) : (
                  ""
               )}

               <div className="form-group col-md-6">
                  <label htmlFor="TELEPHONE" className="label mb-1">
                     Téléphone <span className="text-danger">*</span>
                  </label>
                  <InputText
                     type="text"
                     id="TELEPHONE"
                     name="TELEPHONE"
                     value={data.TELEPHONE}
                     onChange={handleChange}
                     onBlur={checkFieldData}
                     className={`w-100 ${hasError("TELEPHONE") ? "p-invalid" : ""}`}
                  />
                  {hasError("TELEPHONE") && <div className="invalid-feedback">{getError("TELEPHONE")}</div>}
               </div>

               <div className="form-group col-md-6">
                  <label htmlFor="RC" className="label mb-1">
                     Addresse<span className="text-danger">*</span>
                  </label>
                  <InputText
                     type="text"
                     id="ADRESSE"
                     name="ADRESSE"
                     value={data.ADRESSE}
                     onChange={handleChange}
                     onBlur={checkFieldData}
                     className={`w-100 ${hasError("ADRESSE") ? "p-invalid" : ""}`}
                  />
                  {hasError("ADRESSE") && <div className="invalid-feedback">{getError("ADRESSE")}</div>}
               </div>
               <div className="col-md-12 mb-2">
                  <label htmlFor="">
                     Photo <span className="text-danger">*</span>
                  </label>
                  <Image
                     src={datadone?.ICON_LOGO || ""}
                     alt="Image"
                     className="rounded-5"
                     imageClassName="rounded-5 object-fit-cover"
                     imageStyle={{ width: "50px", height: "50px" }}
                     style={{ width: "50px", height: "50px" }}
                     preview
                  />
                  <FileUpload
                     name="LOGO"
                     mode="basic" 
                     accept="image/*"
                     maxFileSize={1000000}
                     chooseLabel="sélectionner un fichier" 
                     className={`p-4 border border-1 py-8 w-100 mt-3 ${hasError("LOGO") ? "p-invalid" : ""} `}
                     onSelect={(e) => {
                        const file = e.files[0]
                        setValue("LOGO", file)
                     }}
                     onClear={() => {
                        setError("LOGO", [])
                        setValue("LOGO", null)
                     }}
                     onRemove={() => {
                        setError("LOGO", [])
                        setValue("LOGO", null)
                     }}
                  />
               </div>
            </div>
            <div className="w-100 d-flex justify-content-end pb-3 mt-3">
               <Button
                  label={intl.formatMessage({ id: "utilisateurs.reinitialiser" })}
                  type="reset"
                  outlined
                  onClick={(e) => {
                     e.preventDefault()
                     setData(initialForm)
                     setErrors({})
                  }}
               />
               <Button
                  label={datadone ? "Modifier" : intl.formatMessage({ id: "utilisateurs.envoyer" })}
                  type="submit"
                  className="ml-3 bg-green"
                  disabled={isSubmitting}
               />
            </div>
         </form>
      </>
   )
}
