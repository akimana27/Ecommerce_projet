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
    quantite: "",
    prix_total: "",
    id_produit: "",
    id_client: "",
    id_status: "",
}

export default function AddCommandePage() {
   const dispacth = useDispatch()
   const [data, handleChange, setData ]= useForm(initialForm)
   const [isSubmitting, setIsSubmitting] = useState(false)
   const navigate = useNavigate()

   // Foreign key data
  const [client, setClient] = useState([]);
  const [produit, setProduit] = useState([]);
  const [status, setStatus] = useState([]);


   const { hasError, getError, setErrors, checkFieldData, isValidate} = useFormErrorsHandle(data, {
      quantite: {
         required: true,
         number: true,
         length: [2, 50],
      },
      prix_total: {
         required: true,
         number: true,
         length: [2, 50],
      }
   })

   // ✅ Fetch clients, produits, and status
  useEffect(() => {
    const fetchData = async () => {
      try {
        const resClient = await fetchApi("/clients");
        const resProduit = await fetchApi("/produits");
        const resStatus = await fetchApi("/status");

        setClient(resClient.result || resClient);
        setProduit(resProduit.result || resProduit);
        setStatus(resStatus.result || resStatus);
      } catch (error) {
        console.error("Erreur de chargement des données :", error);
      }
    };
    fetchData();
  }, []);

  // submit form 
   const handleSubmit = async (e) => {
      try {
         e.preventDefault()
         if (!isValidate()) return false
         setIsSubmitting(true)
         const form = new FormData()
         form.append("quantite", data.quantite)
         form.append("prix_total", data.prix_total)
         form.append("id_client", data.id_client);
         form.append("id_produit", data.id_produit);
         form.append("id_status", data.id_status);

         await fetchApi("/commande/create", {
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
         navigate("/commande")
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

   //breadcrumb setup 
   useEffect(() => {
      dispacth(
         setBreadCrumbItemsAction([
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
               <h1 className="mb-3">NEW commande</h1>
               <hr className="w-100" />
            </div>
            <form className="form w-75 mt-5" onSubmit={handleSubmit}>
               <div className="form-group col-sm">
                  <div className="row">
                     <div className="col-md-4">
                        <label htmlFor="quantite" className="label mb-1">
                           Quantite
                        </label>
                     </div>
                     <div className="col-sm">
                        <InputText
                           autoFocus
                           type="text"
                           placeholder="Ecrire la description"
                           id="quantite"
                           name="quantite"
                           value={data.quantite}
                           onChange={handleChange}
                           onBlur={checkFieldData}
                           className={`w-100 is-invalid ${hasError("quantite") ? "p-invalid" : ""}`}
                        />
                        <div className="invalid-feedback" style={{ minHeight: 21, display: "block" }}>
                           {hasError("quantite") ? getError("quantite") : ""}
                        </div>
                     </div>
                  </div>
                  <div className="row">
                     <div className="col-md-4">
                        <label htmlFor="prix_total" className="label mb-1">
                           Prix Total
                        </label>
                     </div>
                     <div className="col-sm">
                        <InputText
                           autoFocus
                           type="text"
                           placeholder="Ecrire la description"
                           id="prix_total"
                           name="prix_total"
                           value={data.prix_total}
                           onChange={handleChange}
                           onBlur={checkFieldData}
                           className={`w-100 is-invalid ${hasError("prix_total") ? "p-invalid" : ""}`}
                        />
                        <div className="invalid-feedback" style={{ minHeight: 21, display: "block" }}>
                           {hasError("prix_total") ? getError("prix_total") : ""}
                        </div>
                     </div>
                  </div>
                  <div className="row">
                     <div className="col-md-4">
                        <label htmlFor="client" className="label mb-1">
                           Client
                        </label>
                     </div>
                     <div className="col-sm">
                        <Dropdown
                        id="id_client"
                  name="id_client"
                  value={data.id_client}
                  options={client.map((c) => ({
                  label: c.Nom || c.nom_client || `Client ${c.id_client}`,
                  value: c.id_client,
                  }))}
                  onChange={handleChange}
                  placeholder="Choisir un client"
                  className={`w-100 ${hasError("id_client") ? "p-invalid" : ""}`}
                  />
                  <div className="invalid-feedback" style={{ minHeight: 21, display: "block" }}>{hasError("id_client") ? getError("id_client") : ""}
                  </div>
                  </div>
                  </div>
                  <div className="row">
                     <div className="col-md-4">
                        <label htmlFor="produit" className="label mb-1">
                           Produit
                        </label>
                     </div>
                     <div className="col-sm">
                  <Dropdown
                  id="id_produit"
                  name="id_produit"
                  value={data.id_produit}
                  options={produit.map((p) => ({
                    label: p.nom || p.Nom || `Produit ${p.id_produit}`,
                    value: p.id_produit,
                  }))}
                  onChange={handleChange}
                  placeholder="Choisir un produit"
                  className={`w-100 ${hasError("id_produit") ? "p-invalid" : ""}`}
                />
                <div className="invalid-feedback" style={{ minHeight: 21, display: "block" }}>
                  {hasError("id_produit") ? getError("id_produit") : ""}
                        </div>
                     </div>
                  </div>
                  <div className="row">
                     <div className="col-md-4">
                        <label htmlFor="status" className="label mb-1">
                           Status
                        </label>
                     </div>
                     <div className="col-sm">
                  <Dropdown
                  id="id_status"
                  name="id_status"
                  value={data.id_status}
                  options={status.map((s) => ({
                    label: s.Description || s.nom_status || `Status ${s.id_status}`,
                    value: s.id_status,
                  }))}
                  onChange={handleChange}
                  placeholder="Choisir un statut"
                  className={`w-100 ${hasError("id_status") ? "p-invalid" : ""}`}
                />
                <div className="invalid-feedback" style={{ minHeight: 21, display: "block" }}>
                  {hasError("id_status") ? getError("id_status") : ""}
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
