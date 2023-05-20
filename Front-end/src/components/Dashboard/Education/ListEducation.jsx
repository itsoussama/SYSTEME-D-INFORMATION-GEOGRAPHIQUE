import { faChevronLeft, faChevronRight, faEye, faMinus, faPen, faPlus, faSearch, faSliders, faTrash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AuthContext from '../../../context/AuthContext';
import './ListEducation.css';
import { Alert, AlertTitle, Button, Dialog, DialogActions, DialogContent, DialogContentText } from "@mui/material";
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';

function ListEducation() {
    const {user,authTokens,logoutUser} = useContext(AuthContext)
    const [Edus, setEdus] = useState(null)
    const [isClickSetting, setIsClickSetting] = useState(false)
    const [isChecked, setIsChecked] = useState([])
    const [secteurs, setSecteurs] = useState(null)
    const [nature, setNature] = useState(null)
    const [secetub, setSecetub] = useState(null)
    const [categorie, setCategorie] = useState(null)
    const [type, setType] = useState(null)
    const [commune, setCommune] = useState(null)
    const [Search, setSearch] = useState({
        code_edu: '', code_gre:'', code_commune:'', Etb_fr:'',Etb_ar:'',
        fonc:'', n_E_h: 0, n_E_f: 0, inscG:0, 
        inscF:0, secteur:'', secteurEtab:'', natureEtab:'', categorieEtab:'',typeEtab:'', 
        internatG:0, internatF:0,HebG:0,HebF:0,tranG:0,tranF:0
    })
    const [currentPage, setCurrentPage] = useState(1)
    const [validatePopup, setValidatePopup] = useState(false)
    const [deleted, setDeleted] = useState(false);


    let pageSize = 5;

    const handlerCheck = (e) => {
        const {value, checked} = e.target;

        if (checked) {
            setIsChecked([...isChecked, value])
        }else {
            setIsChecked(isChecked.filter((e) => e !== value))
        }
    } 


    const getEdu = async () => {
        let response = await fetch(`http://127.0.0.1:8000/api/edu/`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${authTokens?.access}` 
            }
        }) 
        let data = await response.json()
        if (response.status === 200) {
            setEdus(data)
            setIsChecked([])
            let checkboxs = document.getElementsByClassName('action')
            for (let i = 0; i < checkboxs.length; i++ ) {
                checkboxs.item(i).checked = false
            }
        }
        else if (response.status === 401) {
            logoutUser()
            // window.location.reload()
        }
        else { 
            setEdus([])
        }
    }
    async function getPage(url, page) {
        let response = await fetch(url, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + String(authTokens?.access)
            }
        }) 
        let data = await response.json()
        if (response.status === 200) {
            setEdus(data)
            setCurrentPage(page)
            setIsChecked([])
            let checkboxs = document.getElementsByClassName('action')
            for (let i = 0; i < checkboxs.length; i++ ) {
                    checkboxs.item(i).checked = false
            }
            
        }else if (response.status === 401) {
            logoutUser()
            // window.location.reload()
        }
    }
    async function goToPage(page) {
        let response = await fetch(`http://127.0.0.1:8000/api/edu/?Etablissement_ar=${Search.Etb_ar}&Etablissement_fr=${Search.Etb_fr}&Fonctionne=${Search.fonc}&Nbr_Inscrit_G=${Search.inscG}&Code_etab_edu=${Search.code_edu}&Code_gresa=${Search.code_gre}&Nbr_enseignant_h=${Search.n_E_h}&Nbr_enseignant_f=${Search.n_E_f}&Nbr_Inscrit_G=${Search.inscG}&Nbr_Inscrit_F=${Search.inscF}&page=${page}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + String(authTokens?.access)
            }
        }) 
        let data = await response.json()
        if (response.status === 200) {
            // setIsChecked([])
            setEdus(data)
            let checkboxs = document.getElementsByClassName('action')
            for (let i = 0; i < checkboxs.length; i++ ) {
                checkboxs.item(i).checked = false
            }
            
        }else if (response.status === 401) {
            logoutUser()
            // window.location.reload()
        }
    }
    async function DeleteChecked() {
        if (isChecked.length !== 0 ) {
                let response = await fetch('http://127.0.0.1:8000/api/edu/deleteedus/', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': 'Bearer ' + String(authTokens?.access)
                    },
                    body: JSON.stringify(isChecked)
                })
                if (response.status === 200) {
                    getEdu()
                    setIsChecked([])
                    setDeleted(true)
                }
                else if (response.status === 401) {
                    logoutUser()
                    // window.location.reload()
                }
        }
        // else {
        //     alert('Select a checkbox to delete')
        // }
    }

    useEffect(() => {
        setTimeout(() => {
            setDeleted(false)
        }, 3000);
    }, [deleted])

    const handelValidation = (action) => {
        if (action === 'submit') {
            DeleteChecked()
            setValidatePopup(false)
        } else {
            setValidatePopup(false)
            setIsChecked([])
        }
    }

    function handlePage(page) {
        goToPage(page)
        setCurrentPage(page)
    }

    // function exportReportToExcel() {
    //     let table = document.getElementById('table');
    //     TableToExcel.convert(table[0], {
    //         name: `export.xlsx`,
    //         sheet: {
    //           name: 'Sheet 1'
    //         }
    //     });
    // }
    
    useEffect(() => {
        document.title = 'Chichaoua | List Education'
        getEdu()
        Promise.all([
            fetch(`http://127.0.0.1:8000/api/secteurs/`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + String(authTokens?.access)
            },
            }),
            fetch(`http://127.0.0.1:8000/api/nature/`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + String(authTokens?.access)
            },
            }),
            fetch(`http://127.0.0.1:8000/api/commune/`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + String(authTokens?.access)
            },
            }),
            fetch(`http://127.0.0.1:8000/api/secetub/`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': 'Bearer ' + String(authTokens?.access)
                },
            }),
            fetch(`http://127.0.0.1:8000/api/categorie/`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + String(authTokens?.access)
            },
            }),
            fetch(`http://127.0.0.1:8000/api/type/`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + String(authTokens?.access)
            },
            }),
            
        ])
        .then(([ datasecteurs, datanature, datacommune, datasecetub, datacategorie, datatype]) => {
            return Promise.all([ datasecteurs.json(), datanature.json(), datacommune.json(), datasecetub.json(), datacategorie.json(), datatype.json()])
        })
        .then(([ datasecteurs, datanature, datacommune, datasecetub, datacategorie, datatype]) => {
            setSecteurs(datasecteurs);
            setNature(datanature);
            setCommune(datacommune)
            setSecetub(datasecetub);
            setCategorie(datacategorie);
            setType(datatype);
            setIsChecked([])
        }).catch(() => {
            // window.location.reload()
            logoutUser()
        })
        // SecteurData()
    }, [])

    useEffect(() => {
        fetch(`http://127.0.0.1:8000/api/edu/?Etablissement_ar=${Search.Etb_ar}&Etablissement_fr=${Search.Etb_fr}&Fonctionne=${Search.fonc}&Nbr_Inscrit_G=${Search.inscG}&Code_etab_edu=${Search.code_edu}&Code_gresa=${Search.code_gre}&Nbr_enseignant_h=${Search.n_E_h}&Nbr_enseignant_f=${Search.n_E_f}&Nbr_Inscrit_G=${Search.inscG}&Nbr_Inscrit_F=${Search.inscF}&Code_commune=${Search.code_commune}&Code_secteur=${Search.secteur}`, 
        {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + String(authTokens?.access)
            },
            
        }).then((res) => res.json())
        .then((data) => {
            let checkboxs = document.getElementsByClassName('action')
            for (let i = 0; i < checkboxs.length; i++ ) {
                    checkboxs.item(i).checked = false
            }
            setEdus(data)
            setIsChecked([])
        })
    }, [Search])
    const searchBar = (e) => {
        setSearch((prev) => ({...prev, [e.target.name]: e.target.value}))
    }

    return ( 
        <>

            <div className="flex flex-cols col-span-full bg-white p-12">
                <div className="w-full">
                    {
                        deleted?
                            <Alert severity="info" className="fixed top-5 right-5">
                                <AlertTitle>Suppression réussie !</AlertTitle>
                                L'établissement a été supprimé avec succès
                            </Alert>
                            :
                            null
                    }
                <Dialog
          open={validatePopup}
          // onClose={handelSubmit}
          aria-labelledby="alert-dialog-title"
          aria-describedby="alert-dialog-description"
                        className="delete-popup"
                    >
            <ErrorOutlineIcon className="text-fieldDrab-200 self-center" sx={{'fontSize': '5em'}} />
          <DialogContent>
            <DialogContentText className="w-full max-w-xs text-center" id="alert-dialog-description">
                Êtes-vous sûr de vouloir supprimer ces données ?
            </DialogContentText>
          </DialogContent>
          <DialogActions sx={{justifyContent:'center'}} >
            <Button className="ButtonDeny" onClick={() => handelValidation('submit')} autoFocus>
              OK
            </Button>
            <Button className="ButtonRollback" onClick={() => handelValidation('revert')}>Annuler</Button>
          </DialogActions>
        </Dialog>
                
                    <div className="grid lg:flex lg:flex-row lg:justify-center lg:items-center gap-4 px-2 mb-5">
                    <h1 className='text-lg text-left font-semibold sm:text-xl flex-1 max-lg:col-[span_1_/_span_2]'>List Etablissement d'Education</h1>
                    {isChecked.length !== 0 ? <div className="bg-fieldDrab-50 rounded-md p-3 flex max-lg:col-[span_1_/_span_2] max-sm:col-[span_2_/_span_3]">{isChecked.length} Selected</div> : null}
                    {user.isAdmin ?
                    <div className="actions flex max-lg:col-[span_2_/_span_3] max-lg:place-self-end gap-2">
                        {/* <div className="searchbar hidden bg-blue-200 px-2 py-1 rounded-md">
                            <FontAwesomeIcon icon={faSearch} className='text-blue-500 mr-3 text-lg ' />
                        <input type="text" name="search" className="bg-transparent focus:outline-none " />
                        <button className="bg-sky-300 p-2 rounded-md text-sm">Search</button>
                        </div>
                        <FontAwesomeIcon icon={faSearch} className='block lg:hidden text-blue-500 mr-3 text-lg p-3 border border-blue-400 rounded-md bg-sky-200 -scale-x-100' /> */}
                        <div className="edit flex md:flex gap-2">
                                <button disabled={isChecked.length === 0 ? true : false} onClick={()=> (DeleteChecked, setValidatePopup(true))} className={`bg-red-500 px-5 py-3 duration-200 ${isChecked.length === 0 ? 'opacity-0' : ' opacity-100'} text-white flex justify-center items-center rounded-md duration-200 `}>
                                    <FontAwesomeIcon icon={faTrash} className=' text-lg md:mr-3' /> <span className="hidden md:block">Delete</span>
                                </button>
                            <button disabled={isChecked.length !== 1 ? true : false} className={`bg-blue-400 px-5 py-3 duration-200 ${isChecked.length !== 1 ? 'opacity-1' : ' opacity-100'} text-white flex justify-center items-center rounded-md duration-200 `}>
                                    <Link to={`/education/${isChecked.length !== 0 && isChecked[0]}/update`} onClick={(e) => isChecked.length !== 1 && e.preventDefault()} className={`flex ${isChecked.length !== 1 ? 'cursor-default' : 'cursor-pointer'} items-center`}><FontAwesomeIcon icon={faPen} className=' text-lg md:mr-3' /> <span className="hidden md:block">Edit</span></Link>
                                    {/* <Link to={`${isChecked.length !== 0 && isChecked[0]}/update`} onClick={(e) => isChecked.length !==1 && e.preventDefault() }><FontAwesomeIcon icon={faPen} className=' text-lg mr-3' /> Edit</Link> */}
                                </button>
                            <Link to={'/education/add'} className="bg-fieldDrab-500 px-5 py-3 md:py-3 text-white flex justify-center items-center md:px-3 rounded-md">
                                <FontAwesomeIcon icon={faPlus} className='text-lg md:mr-3' /> <p className="hidden md:block">Ajouter Etablissment</p>
                            </Link>
                            {/* <button id="btnExport" onClick={exportReportToExcel}>Export HTML Table</button> */}
                        </div>
                        
                    </div>
                     :<></>}
                </div>
            <div className="list-content rounded-lg my-2 shadow-md overflow-hidden">
                <div className="flex flex-col">
                    <div className="table-content overflow-x-auto sm:-mx-6 lg:-mx-8">
                        <div className="inline-block min-w-full sm:px-6 lg:px-8">
                            <div className="overflow-hidden">
                                
                                <table id="table" className="min-w-full text-left text-sm font-light">
                                    <thead
                                    className="border-b bg-fieldDrab-500 text-white font-medium ">
                                    <tr>
                                    <th scope="col" className="px-6 py-4 min-w-[100px] md:min-w-[50px]">#</th>
                                    <th scope="col" className="px-6 py-4 min-w-[100px] md:min-w-[200px]">Code Etab Edu</th>
                                    <th scope="col" className="px-6 py-4 min-w-[100px] md:min-w-[200px]">Code Gresa</th>
                                    <th scope="col" className="px-6 py-4 min-w-[100px] md:min-w-[200px]">Commune</th>
                                    <th scope="col" className="px-6 py-4 min-w-[100px] md:min-w-[200px]">Etablissement Fr</th>
                                    <th scope="col" className="px-6 py-4 min-w-[100px] md:min-w-[200px]">Etablissement Ar</th>
                                    <th scope="col" className="px-6 py-4 min-w-[100px] md:min-w-[200px]">Fonctionne</th>
                                    <th scope="col" className="px-6 py-4 min-w-[100px] md:min-w-[200px]">Nbr Enseignant H</th>
                                    <th scope="col" className="px-6 py-4 min-w-[100px] md:min-w-[200px]">Nbr Enseignant F</th>
                                    <th scope="col" className="px-6 py-4 min-w-[100px] md:min-w-[200px]">Nbr Inscrit G</th>
                                    <th scope="col" className="px-6 py-4 min-w-[100px] md:min-w-[200px]">Nbr Inscrit F</th>
                                    <th scope="col" className="px-6 py-4 min-w-[100px] md:min-w-[200px]">Secteur</th>
                                    <th scope="col" className="px-6 py-4 min-w-[100px] md:min-w-[200px]">Secteur Etab</th>
                                    <th scope="col" className="px-6 py-4 min-w-[100px] md:min-w-[200px]">Nature Etab</th>
                                    <th scope="col" className="px-6 py-4 min-w-[100px] md:min-w-[200px]">Categorie Etab</th>
                                    <th scope="col" className="px-6 py-4 min-w-[100px] md:min-w-[200px]">Type Etab</th>
                                    <th scope="col" className="px-6 py-4 min-w-[100px] md:min-w-[200px]">Internat G</th>
                                    <th scope="col" className="px-6 py-4 min-w-[100px] md:min-w-[200px]">Internat F</th>
                                    <th scope="col" className="px-6 py-4 min-w-[100px] md:min-w-[200px]">Hebergement G</th>
                                    <th scope="col" className="px-6 py-4 min-w-[100px] md:min-w-[200px]">Hebergement F</th>
                                    <th scope="col" className="px-6 py-4 min-w-[100px] md:min-w-[200px]">Transport G</th>
                                    <th scope="col" className="px-6 py-4 min-w-[100px] md:min-w-[200px]">Transport F</th>
                                    </tr>
                                </thead>
                                <tbody>
                            <tr>
                                <td className="text-center"></td>
                                <td className="text-center"><input type="text" name="code_edu" placeholder='&#61442; Code Edu' onChange={searchBar} className="filter w-10/12 rounded-md my-1 border border-fieldDrab-500 px-2 py-1" /></td>
                                <td className="text-center"><input type="text" name="code_gre" placeholder='&#61442; Code Gresa' onChange={searchBar} className="filter w-10/12 rounded-md my-1 border border-fieldDrab-500 px-2 py-1" /></td>
                                {/* <td className="text-center"><input type="text" name="code_commune" placeholder='&#61442; Commune' onChange={searchBar} className="filter w-10/12 rounded-md my-1 border border-fieldDrab-500 px-2 py-1" /></td> */}
                                <td>
                                    <div className="text-center border border-fieldDrab-500 w-10/12 mx-auto rounded-md">

                                    <FontAwesomeIcon icon={faSearch} className='text-fieldDrab-500 text-lg' />
                                    <select name="code_commune" id="" onChange={searchBar} className="px-8 py-2 focus:outline-none w-10/12">
                                    {/* <FontAwesomeIcon icon={faSearch} className='text-fieldDrab-500 text-xs md:text-lg' />
                                    <select name="code_commune" id="" onChange={searchBar} className="text-xs md:text-base px-2 md:px-8 py-2 focus:outline-none w-10/12"> */}
                                        <option value="" disabled>Commune</option>
                                        <option value="">All</option>
                                        {commune && commune?.map((com, i) => (
                                            <option key={i} value={com.id}>{com.Commune_fr}</option>
                                        ))}
                                    </select>
                                    </div>
                                </td>
                                <td className="text-center"><input type="text" name="Etb_fr" placeholder='&#61442; Code Etab Fr' onChange={searchBar} className="filter w-10/12 rounded-md my-1 border border-fieldDrab-500 px-2 py-1" /></td>
                                <td className="text-center"><input type="text" name="Etb_ar" placeholder='&#61442; Code Etab Ar' onChange={searchBar} className="filter w-10/12 rounded-md my-1 border border-fieldDrab-500 px-2 py-1" /></td>
                                <td className="text-center"><input type="text" name="fonc" placeholder='&#61442; Fonctionnel' onChange={searchBar} className="filter w-10/12 rounded-md my-1 border border-fieldDrab-500 px-2 py-1" /></td>
                                <td className="text-center"><input type="number" min='0' name="n_E_h" placeholder='&#61442; Enseignant H' onChange={searchBar} className="filter w-10/12 rounded-md my-1 border border-fieldDrab-500 px-2 py-1" /></td>
                                <td className="text-center"><input type="number" min='0' name="n_E_f" placeholder='&#61442; Enseignant F' onChange={searchBar} className="filter w-10/12 rounded-md my-1 border border-fieldDrab-500 px-2 py-1" /></td>
                                <td className="text-center"><input type="number" min='0' name="inscG" placeholder='&#61442; Inscrit G' onChange={searchBar} className="filter w-10/12 rounded-md my-1 border border-fieldDrab-500 px-2 py-1" /></td>
                                <td className="text-center"><input type="number" min='0' name="inscF" placeholder='&#61442; Inscrit F' onChange={searchBar} className="filter w-10/12 rounded-md my-1 border border-fieldDrab-500 px-2 py-1" /></td>
                                <td className="text-center">
                                    <div className="text-center border border-fieldDrab-500 w-10/12 mx-auto rounded-md">
                                        <FontAwesomeIcon icon={faSearch} className='text-fieldDrab-500 text-lg' />
                                        <select name="secteur" id="" onChange={searchBar} className="px-8 py-2 focus:outline-none w-10/12">
                                            <option value="" disabled>Commune</option>
                                            {secteurs && secteurs?.map((sec, i) => (
                                                <option key={i} value={sec.id}>{sec.Secteur}</option>
                                            ))}
                                        </select>
                                    </div>
                                </td>
                                <td className="text-center"><input type="text" name="secteurEtab" placeholder='&#61442; Secteur Etab' onChange={searchBar} className="filter w-10/12 rounded-md my-1 border border-fieldDrab-500 px-2 py-1" /></td>
                                <td className="text-center"><input type="text" name="natureEtab" placeholder='&#61442; Nature Etab' onChange={searchBar} className="filter w-10/12 rounded-md my-1 border border-fieldDrab-500 px-2 py-1" /></td>
                                <td className="text-center"><input type="text" name="categorieEtab" placeholder='&#61442; Categorie Etab' onChange={searchBar} className="filter w-10/12 rounded-md my-1 border border-fieldDrab-500 px-2 py-1" /></td>
                                <td className="text-center"><input type="text" name="typeEtab" placeholder='&#61442; Type Etab' onChange={searchBar} className="filter w-10/12 rounded-md my-1 border border-fieldDrab-500 px-2 py-1" /></td>
                                <td className="text-center"><input type="number" min='0' name="internatG" placeholder='&#61442; internat G' onChange={searchBar} className="filter w-10/12 rounded-md my-1 border border-fieldDrab-500 px-2 py-1" /></td>
                                <td className="text-center"><input type="number" min='0' name="internatF" placeholder='&#61442; internat F' onChange={searchBar} className="filter w-10/12 rounded-md my-1 border border-fieldDrab-500 px-2 py-1" /></td>
                                <td className="text-center"><input type="number" min='0' name="HebG" placeholder='&#61442; Hebergement G' onChange={searchBar} className="filter w-10/12 rounded-md my-1 border border-fieldDrab-500 px-2 py-1" /></td>
                                <td className="text-center"><input type="number" min='0' name="HebF" placeholder='&#61442; Hebergement F' onChange={searchBar} className="filter w-10/12 rounded-md my-1 border border-fieldDrab-500 px-2 py-1" /></td>
                                <td className="text-center"><input type="number" min='0' name="tranG" placeholder='&#61442; Transport G' onChange={searchBar} className="filter w-10/12 rounded-md my-1 border border-fieldDrab-500 px-2 py-1" /></td>
                                <td className="text-center"><input type="number" min='0' name="tranF" placeholder='&#61442; Transport F' onChange={searchBar} className="filter w-10/12 rounded-md my-1 border border-fieldDrab-500 px-2 py-1" /></td>
                            </tr>
                            {Edus?.results?.map((edu, i) => (
                                <tr key={i} className={`border-b ${i%2 !== 0 ? 'bg-white' : 'bg-fieldDrab-50'} `}>
                                    <td className="text-center flex items-center min-h-full py-5 pl-3">
                                        <Link to={`/education/${edu.Code_etab_edu}/`} className="flex items-center"><FontAwesomeIcon icon={faEye} className=' text-lg md:mr-3 text-fieldDrab-500' /></Link>
                                        <input type="checkbox" name="action" id="" onChange={handlerCheck} className="action w-4 h-4 accent-[#d17453] ml-3" value={edu.Code_etab_edu} />
                                    </td>
                                    <td className="whitespace-nowrap px-6 py-4 font-medium">{edu.Code_etab_edu}</td>
                                    <td className="whitespace-nowrap px-6 py-4">{edu.Code_gresa}</td>
                                    <td className="whitespace-nowrap px-6 py-4">{commune && commune?.find(e => e.id === edu.Code_commune)?.Commune_fr}</td>
                                    <td className="whitespace-nowrap px-6 py-4">{edu.Etablissement_fr}</td>
                                    <td className="whitespace-nowrap px-6 py-4">{edu.Etablissement_ar}</td>
                                    <td className="whitespace-nowrap px-6 py-4">{edu.Fonctionne}</td>
                                    <td className="whitespace-nowrap px-6 py-4">{edu.Nbr_enseignant_h}</td>
                                    <td className="whitespace-nowrap px-6 py-4">{edu.Nbr_enseignant_f}</td>
                                    <td className="whitespace-nowrap px-6 py-4">{edu.Nbr_inscrit_g}</td>
                                    <td className="whitespace-nowrap px-6 py-4">{edu.Nbr_inscrit_f}</td>
                                    {/* <td className="whitespace-nowrap px-6 py-4">{edu.Code_secteur}</td> */}
                                    <td className="whitespace-nowrap px-6 py-4">{secteurs && secteurs[0]?.Secteur}</td>
                                    <td className="whitespace-nowrap px-6 py-4">{secetub && secetub.find(e => e.id === edu.Secteur_etab)?.Secteur_edu}</td>
                                    <td className="whitespace-nowrap px-6 py-4">{nature && nature.find(e => e.id === edu.Niveau_education)?.Niveau_edu}</td>
                                    <td className="whitespace-nowrap px-6 py-4">{categorie && categorie.find(e => e.id === edu.Type_attachement)?.Type_attachement}</td>
                                    <td className="whitespace-nowrap px-6 py-4">{type && type.find(e => e.id === edu.Type_enseignement)?.Type_enseignement}</td>
                                    <td className="whitespace-nowrap px-6 py-4">{edu.Internat_g}</td>
                                    <td className="whitespace-nowrap px-6 py-4">{edu.Internat_f}</td>
                                    <td className="whitespace-nowrap px-6 py-4">{edu.Hebergement_g}</td>
                                    <td className="whitespace-nowrap px-6 py-4">{edu.Hebergement_f}</td>
                                    <td className="whitespace-nowrap px-6 py-4">{edu.Transport_g}</td>
                                    <td className="whitespace-nowrap px-6 py-4">{edu.Transport_f}</td>
                                </tr>
                            ))}
                        </tbody>
                        </table>
                    </div>
                </div>
            </div>
            </div>
            </div>
                    {/* <div className="flex items-center justify-between">
                    <div className="text-slate-400">Showing <span>{Edus?.count /4 * currentPage}</span> of <span>{Edus?.count * currentPage}</span></div>
                <div className="text-center">
                    {Math.ceil(Edus?.count / 5) >= 1 ?
                        <>{Edus?.previous && <button className="px-4 py-2 my-5 mx-3" onClick={() => getPage(Edus.previous)}><FontAwesomeIcon icon={faChevronLeft} /></button>}
                        <button className=" px-2 py-1 mx-1 my-5" onClick={() => handlePage(1)}>{1}</button>
                        {Edus?.count && Array.from(Array(Math.floor(Edus.count / 5)), (e, i) => i === 0  ? '' : currentPage < i + 1 ? <button key={i} className=" px-2 py-1 mx-1 my-5" onClick={() => handlePage(i + 1)}>{i + 1}</button> :currentPage + 2 ? '...' : i === Math.floor(Edus.count / 3) - 2 && <button key={i} className=" px-2 py-1 mx-1 my-5" onClick={() => handlePage(i + 1)}>{i + 1}</button> )}
                        <button className=" px-2 py-1 mx-1 my-5" onClick={() => handlePage(Math.ceil(Edus.count / 5))}>{Math.ceil(Edus.count / 5)}</button>
                        {Edus?.next && <button className=" px-4 py-2 my-5 mx-3" onClick={() => getPage(Edus.next)}><FontAwesomeIcon icon={faChevronRight} /></button>}
                        </>
                        :
                        <></>
                        }
                        </div>
                        </div> */}
                    <div className="flex mt-6 sm:mt-0 flex-col sm:flex-row items-center justify-between">
                        <div className="text-slate-400">Showing <span>{Math.ceil( currentPage * pageSize - (pageSize - 1))}</span> to <span>{Math.ceil((pageSize * currentPage) - (pageSize - Edus?.results?.length || 0))}</span> of <span>{ Edus?.count}</span></div>
                            <div className="text-center">
                            {Math.floor(Edus?.count / pageSize) >= 1 ?
                                <> <button disabled={!Edus?.previous} className={`px-4 py-2 my-5 mx-3 duration-100 ${Edus?.previous ? 'opacity-100' : 'opacity-0'}`} onClick={() => getPage(Edus.previous, currentPage - 1)}><FontAwesomeIcon className="text-fieldDrab-500" icon={faChevronLeft} /></button>
                                <button className={`px-2 py-1 mx-1 my-5 ${currentPage ===  1 ? 'border-b-2 border-fieldDrab-500' : ''}`} onClick={() => handlePage(1)}>{1}</button>
                                {currentPage > 3 ? '...' : ''}
                                {Edus?.count && Array.from(Array(Math.ceil(Edus.count / pageSize) - 1), (e, i) => i === 0  ? '' : currentPage >= i   ? i  < currentPage - 2  ? '' : <button key={i} className={`numberpage px-2 py-1 mx-1 my-5 ${currentPage === i + 1 ? 'border-b-2 border-fieldDrab-500' : ''}`} onClick={() => handlePage(i + 1)}>{i + 1}</button> : i >= currentPage - 1  ?  '' :   i === Math.ceil(Edus.count / pageSize) + 1 && <button key={i} className="px-2 py-1 mx-1 my-5 x" onClick={() => handlePage(i + 1)}>{i + 1}</button> )}
                                {currentPage < Math.ceil(Edus.count / pageSize) - 2 ? '...' : ''}
                                <button className={`px-2 py-1 mx-1 my-5 ${currentPage ===  Math.ceil(Edus.count / pageSize) ? 'border-b-2 border-fieldDrab-500' : ''}`} onClick={() => handlePage(Math.ceil(Edus.count / pageSize))}>{Math.ceil(Edus.count / pageSize)}</button>
                                <button disabled={!Edus?.next} className={`px-4 py-2 my-5 mx-3 duration-100 ${Edus?.next ? 'opacity-100' : 'opacity-0'}`} onClick={() => getPage(Edus.next, currentPage + 1)}><FontAwesomeIcon className="text-fieldDrab-500" icon={faChevronRight} /></button>
                                </>
                                :
                                <></>
                            }
                        </div>
                    </div> 
                {/* <div>
                    {Math.ceil(Edus?.count / 3) >= 1 ?
                        <>{Edus?.previous && <button className="px-4 py-2 my-5 mx-3" onClick={() => getPage(Edus.previous)}><FontAwesomeIcon icon={faChevronLeft} /></button>}
                        {Edus?.count && Array.from(Array(Math.ceil(Edus.count / 3)), (e, i) => i > 1 && i < 5 ? <button key={i} className=" px-2 py-1 mx-1 my-5" onClick={() => goToPage(i + 1)}>{i + 1}</button>: '...' )}
                        {Edus?.next && <button className=" px-4 py-2 my-5 mx-3" onClick={() => getPage(Edus.next)}><FontAwesomeIcon icon={faChevronRight} /></button>}
                        </>
                        :
                        <></>
                    }
                </div> */}
            </div>
            </div>
        </>
    );
}

export default ListEducation;