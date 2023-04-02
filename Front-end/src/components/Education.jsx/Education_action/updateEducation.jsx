import { useContext, useEffect, useState } from "react";
import AuthContext from './../../../context/AuthContext';
import userImg from './../../../assets/user.png';
import { useNavigate, useParams } from "react-router-dom";

function UpdateEdu() {
    const {user} = useContext(AuthContext)
    const [etabEdu, setEtabEdu] = useState(null)
    // const [getEdu, setGetEdu] = useState(null)
    const [secteurs, setSecteurs] = useState(null)
    const [nature, setNature] = useState(null)
    const [secetub, setSecetub] = useState(null)
    const [categorie, setCategorie] = useState(null)
    const [type, setType] = useState(null)
    const {id} = useParams()
    const navigate = useNavigate()
    useEffect(() => {
        // fetch(`http://127.0.0.1:8000/api/edu/${id}/`, {
        //     method: 'GET',
        //     headers: {
        //         'Content-Type': 'application/json'
        //     },
        // }).then((response) =>  response.json())
        // .then((data) => setEtabEdu(data))
        // fetch(`http://127.0.0.1:8000/api/secteurs/`, {
        //     method: 'GET',
        //     headers: {
        //         'Content-Type': 'application/json'
        //     },
        // }).then((response) =>  response.json())
        // .then((data) => setSecteurs(data))
        // fetch(`http://127.0.0.1:8000/api/nature/`, {
        //     method: 'GET',
        //     headers: {
        //         'Content-Type': 'application/json'
        //     },
        // }).then((response) =>  response.json())
        // .then((data) => setNature(data))
        // fetch(`http://127.0.0.1:8000/api/secetub/`, {
        //     method: 'GET',
        //     headers: {
        //         'Content-Type': 'application/json'
        //     },
        // }).then((response) =>  response.json())
        // .then((data) => setSecetub(data))
        // fetch(`http://127.0.0.1:8000/api/categorie/`, {
        //     method: 'GET',
        //     headers: {
        //         'Content-Type': 'application/json'
        //     },
        // }).then((response) =>  response.json())
        // .then((data) => setCategorie(data))
        // fetch(`http://127.0.0.1:8000/api/type/`, {
        //     method: 'GET',
        //     headers: {
        //         'Content-Type': 'application/json'
        //     },
        // }).then((response) =>  response.json())
        // .then((data) => setType(data))
        Promise.all([
            fetch(`http://127.0.0.1:8000/api/edu/${id}/`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                },
            }),
            fetch(`http://127.0.0.1:8000/api/secteurs/`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            }),
            fetch(`http://127.0.0.1:8000/api/nature/`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            }),
            fetch(`http://127.0.0.1:8000/api/secetub/`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                },
            }),
            fetch(`http://127.0.0.1:8000/api/categorie/`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            }),
            fetch(`http://127.0.0.1:8000/api/type/`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            })
        ])
        .then(([dataEdu, datasecteurs, datanature, datasecetub, datacategorie, datatype]) => {
            return Promise.all([dataEdu.json(), datasecteurs.json(), datanature.json(), datasecetub.json(), datacategorie.json(), datatype.json()])
        })
        .then(([dataEdu, datasecteurs, datanature, datasecetub, datacategorie, datatype]) => {
            setEtabEdu(dataEdu);
            setSecteurs(datasecteurs);
            setNature(datanature);
            setSecetub(datasecetub);
            setCategorie(datacategorie);
            setType(datatype);
        })
        
    }, [])
    function changeHandler(e) {
        setEtabEdu((prev) => ({...prev, [e.target.name] : e.target.value}))
        console.log(etabEdu);
    }
    const submitHundler = async (e) => {
        e.preventDefault();
        let response = await fetch(`http://127.0.0.1:8000/api/edu/${id}/update/`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(etabEdu)
        });
        if (response.status === 200) {
            navigate('/list-education')
        }
        console.log(etabEdu);


    }
    return ( 
        <>
            <div className="container mx-auto px-7 md:px-14 py-16">
                <div className="head flex justify-between items-center">
                    <p className="text-xs md:text-xl">Ajouter enquéte education</p>
                    <span className="flex items-center md:gap-5">
                        <p className="text-xs md:text-lg mr-1">Salut, {user.name}</p>
                        <div className="user-img flex justify-center items-center bg-[#D9D9D9] rounded-full w-10 h-10 md:w-12 md:h-12">
                                <img src={userImg} alt="" className="w-1/3 md:w-1/2" />
                            </div>
                    </span>
                </div>
                <div className="form-content w-full mx-auto mt-10 md:w-5/6 lg:w-4/6 border border-blue-400 bg-sky-100 px-2 py-4">
                    <form action="" onSubmit={submitHundler}>
                        <div className="hidden items-center gap-1 mb-4">
                            <label htmlFor="code_edu" className="w-full md:w-1/4 ">Code Etab Edu :</label>
                            <input type="text" required id="code_edu" defaultValue={etabEdu?.Code_etab_edu} name="Code_etab_edu" placeholder="..." onChange={changeHandler} className="w-full md:w-5/12  border border-blue-400 py-1 px-2" />
                        </div>
                        <div className="flex flex-col md:flex-row items-center gap-1 mb-4">
                            <label htmlFor="Code_gresa" className="w-full md:w-1/4 ">Code Gresa :</label>
                            <input type="text" required id="Code_gresa" defaultValue={etabEdu?.Code_gresa} name="Code_gresa" placeholder="..." onChange={changeHandler} className="w-full md:w-5/12  border border-blue-400 py-1 px-2" />
                        </div>
                        <div className="flex flex-col md:flex-row items-center gap-1 mb-4">
                            <label htmlFor="Etablissement_fr" className="w-full md:w-1/4 ">Etablissement Fr :</label>
                            <input type="text" required id="Etablissement_fr" defaultValue={etabEdu?.Etablissement_fr} name="Etablissement_fr" placeholder="..." onChange={changeHandler} className="w-full md:w-5/12  border border-blue-400 py-1 px-2" />
                        </div>
                        <div className="flex flex-col md:flex-row items-center gap-1 mb-4">
                            <label htmlFor="Etablissement_ar" className="w-full md:w-1/4 ">Etablissement Ar :</label>
                            <input type="text" required id="Etablissement_ar" defaultValue={etabEdu?.Etablissement_ar} name="Etablissement_ar" placeholder="..." onChange={changeHandler} className="w-full md:w-5/12  border border-blue-400 py-1 px-2" />
                        </div>
                        <div className="flex flex-col md:flex-row items-center gap-1 mb-4">
                            <label htmlFor="Fonctionne" className="w-full md:w-1/4 ">Fonctionne :</label>
                            <input type="text" required id="Fonctionne" defaultValue={etabEdu?.Fonctionne} name="Fonctionne" placeholder="..." onChange={changeHandler} className="w-full md:w-5/12  border border-blue-400 py-1 px-2" />
                        </div>
                        <div className="flex flex-col md:flex-row items-center gap-1 mb-4">
                            <label htmlFor="Nbr_enseignant_h" className="w-full md:w-1/4 ">Nbr Enseignant H :</label>
                            <input type="text" required id="Nbr_enseignant_h" defaultValue={etabEdu?.Nbr_enseignant_h} name="Nbr_enseignant_h" placeholder="..." onChange={changeHandler} className="w-full md:w-5/12  border border-blue-400 py-1 px-2" />
                        </div>
                        <div className="flex flex-col md:flex-row items-center gap-1 mb-4">
                            <label htmlFor="Nbr_enseignant_f" className="w-full md:w-1/4 ">Nbr Enseignant F :</label>
                            <input type="text" required id="Nbr_enseignant_f" defaultValue={etabEdu?.Nbr_enseignant_f} name="Nbr_enseignant_f" placeholder="..." onChange={changeHandler} className="w-full md:w-5/12  border border-blue-400 py-1 px-2" />
                        </div>
                        <div className="flex flex-col md:flex-row items-center gap-1 mb-4">
                            <label htmlFor="Nbr_inscrit_g" className="w-full md:w-1/4 ">Nbr Inscrit G :</label>
                            <input type="text" required id="Nbr_inscrit_g"  defaultValue={etabEdu?.Nbr_inscrit_g} name="Nbr_inscrit_g" placeholder="..." onChange={changeHandler} className="w-full md:w-5/12  border border-blue-400 py-1 px-2" />
                        </div>
                        <div className="flex flex-col md:flex-row items-center gap-1 mb-4">
                            <label htmlFor="Nbr_inscrit_f" className="w-full md:w-1/4 ">Nbr Inscrit F :</label>
                            <input type="text" required id="Nbr_inscrit_f" defaultValue={etabEdu?.Nbr_inscrit_f} name="Nbr_inscrit_f" placeholder="..." onChange={changeHandler} className="w-full md:w-5/12  border border-blue-400 py-1 px-2" />
                        </div>
                        <div className="flex flex-col md:flex-row items-center gap-1 mb-4">
                            <label htmlFor="Code_secteur" className="w-full md:w-1/4 ">Code Secteur :</label>
                            {/* <input type="text" required id="Code_secteur" name="Code_secteur" placeholder="..." onChange={changeHandler} className="w-full md:w-5/12  border border-blue-400 py-1 px-2" /> */}
                            <select name="Code_secteur" value={etabEdu?.Code_secteur} id="Code_secteur" onChange={changeHandler} required>
                                <option value="">Choose secteur</option>
                                {secteurs?.map((secteur) => (
                                    <option value={secteur.Code_secteur} key={secteur.Code_secteur}>{secteur.Secteur}</option>
                                ))}
                            </select>
                        </div>
                        <div className="flex flex-col md:flex-row items-center gap-1 mb-4">
                            <label htmlFor="Secteur_etab" className="w-full md:w-1/4 ">Secteur Etab :</label>
                            {/* <input type="text" required defaultValue={etabEdu?.Secteur_etab} id="Secteur_etab" name="Secteur_etab" placeholder="..." onChange={changeHandler} className="w-full md:w-5/12  border border-blue-400 py-1 px-2" /> */}
                            <select name="Secteur_etab" id="" value={etabEdu?.Secteur_etab} onChange={changeHandler}>
                            <option value="">Choose secteur</option>
                                {secetub?.map((sec) => (
                                        <option value={sec.id} key={sec.id}>{sec.Secteur_edu}</option>
                                ))}
                            </select>
                        </div>
                        <div className="flex flex-col md:flex-row items-center gap-1 mb-4">
                            <label htmlFor="Nature_etab" className="w-full md:w-1/4 ">Nature Etab :</label>
                            {/* <input type="text" required id="Nature_etab" name="Nature_etab" placeholder="..." onChange={changeHandler} className="w-full md:w-5/12  border border-blue-400 py-1 px-2" /> */}
                            <select name="Nature_etab" id="" value={etabEdu?.Nature_etab} onChange={changeHandler}>
                            <option value="">Choose secteur</option>
                                {nature?.map((nat) => (
                                        <option value={nat.id} key={nat.id}>{nat.Nature_etab}</option>
                                ))}
                            </select>
                        </div>
                        <div className="flex flex-col md:flex-row items-center gap-1 mb-4">
                            <label htmlFor="Categorie_etab" className="w-full md:w-1/4 ">Categorie Etab :</label>
                            {/* <input type="text" required id="Categorie_etab" name="Categorie_etab" placeholder="..." onChange={changeHandler} className="w-full md:w-5/12  border border-blue-400 py-1 px-2" /> */}
                            <select name="Categorie_etab" id="" value={etabEdu?.Categorie_etab} onChange={changeHandler}>
                            <option value="">Choose secteur</option>
                                {categorie?.map((cat) => (
                                        <option value={cat.id} key={cat.id}>{cat.Categorie_etab}</option>
                                ))}
                            </select>
                        </div>
                        <div className="flex flex-col md:flex-row items-center gap-1 mb-4">
                            <label htmlFor="Type_etab" className="w-full md:w-1/4 ">Type Etab :</label>
                            {/* <input type="text" required id="Type_etab" name="Type_etab" placeholder="..." onChange={changeHandler} className="w-full md:w-5/12  border border-blue-400 py-1 px-2" /> */}
                            <select name="Type_etab" id="" value={etabEdu?.Type_etab} onChange={changeHandler}>
                            <option value="">Choose secteur</option>
                                {type?.map((type) => (
                                        <option value={type.id} key={type.id}>{type.Type_etab}</option>
                                ))}
                            </select>
                        </div>
                        <div className="w-fit mx-auto">
                        <input type="submit" value={`Save`} className="bg-blue-300 px-10 py-2 rounded-md " />
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}

export default UpdateEdu;