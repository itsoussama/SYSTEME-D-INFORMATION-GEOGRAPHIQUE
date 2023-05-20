import { faAngleLeft } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useContext, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import userImg from './../../../../assets/user.png';
import AuthContext from './../../../../context/AuthContext';
import Header from "../../../Layout/Header";
import MapForm from "../../../Map/MapForm";
import Map from "../../../Map/Map";
function ShowEducation() {
    const {user,authTokens,logoutUser} = useContext(AuthContext)
    const [Edus, setEdus] = useState(null)
    const [isClickSetting, setIsClickSetting] = useState(false)
    const [isChecked, setIsChecked] = useState([])
    const [secteurs, setSecteurs] = useState(null)
    const [nature, setNature] = useState(null)
    const [secetub, setSecetub] = useState(null)
    const [categorie, setCategorie] = useState(null)
    const [type, setType] = useState(null)
    const [region, setRegion] = useState('Marrakech-Safi')
    const [province, setProvince] = useState('Chichaoua')
    const [commune, setCommune] = useState(null)
    const {id} = useParams()
    useEffect(() => {
        Promise.all([
            fetch(`http://127.0.0.1:8000/api/edu/${id}/`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': 'Bearer ' + String(authTokens?.access)
                },
            }),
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
            fetch(`http://127.0.0.1:8000/api/commune/`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + String(authTokens?.access)
            },
            }),
        ])
        .then(([dataEdu, datasecteurs, datanature, datasecetub, datacategorie, datatype, datatcommune]) => {
            return Promise.all([dataEdu.json(), datasecteurs.json(), datanature.json(), datasecetub.json(), datacategorie.json(), datatype.json(), datatcommune.json()])
        })
        .then(([dataEdu, datasecteurs, datanature, datasecetub, datacategorie, datatype, datatcommune]) => {
            setEdus(dataEdu);
            setSecteurs(datasecteurs);
            setNature(datanature);
            setSecetub(datasecetub);
            setCategorie(datacategorie);
            setType(datatype);
            setCommune(datatcommune);
        })
        
    }, [])
    return ( 
        <>
        {/* <div className="px-14 py-4 bg-gray-100 head flex justify-between items-center">
                    <p className="text-xs md:text-lg">Etablissement Education information</p>
                    <span className="flex items-center md:gap-5">
                        <p className="text-xs md:text-lg mr-1">Salut, {user?.name}</p>
                        <div className="user-img flex justify-center items-center bg-[#D9D9D9] rounded-full w-10 h-10 md:w-12 md:h-12">
                                <img src={userImg} alt="" className="w-1/3 md:w-1/2" />
                            </div>
                    </span>
            </div> */}
            <Header page={"Etablissement Education information"} activeMenu={true} />
            <div className="flex flex-col md:flex-row min-h-[91.5vh] md:h-[91.5vh]">
                <div className="etab-info w-full md:w-5/12 px-4 overflow-y-auto">
                <div className="my-2"><Link to={`/education`} className="ml-1 pb-0.5 text-fieldDrab-800 border-b border-fieldDrab-500"><FontAwesomeIcon icon={faAngleLeft}/>  Reteur à la list</Link></div>
                <div className="base-info my-5 shadow-md shadow-gray-100 p-3">
                    <h1 className="text-xl mb-5 w-fit border-b border-fieldDrab-500">Base information: </h1>
                    <p className="p-2  text-sm px-5 cursor-default w-full flex items-center"><span className="w-6/12">Code Gresa : </span><span className="w-5/12 text-center text-base ml-5 border-b border-fieldDrab-500 px-4 py-1.5">{Edus?.Code_gresa}</span></p>
                    <p className="p-2  text-sm px-5 cursor-default w-full flex items-center"><span className="w-6/12">Nom Etablissement Fr :</span> <span className="w-5/12 text-center text-base ml-5 border-b border-fieldDrab-500 px-4 py-1.5">{Edus?.Etablissement_fr}</span></p>
                    <p className="p-2  text-sm px-5 cursor-default w-full flex items-center"><span className="w-6/12">Nom Etablissement Ar :</span> <span className="w-5/12 text-center text-base ml-5 border-b border-fieldDrab-500 px-4 py-1.5">{Edus?.Etablissement_ar}</span></p>
                    <p className="p-2  text-sm px-5 cursor-default w-full flex items-center"><span className="w-6/12">Secteur Education :</span> <span className="w-5/12 text-center text-base ml-5 border-b border-fieldDrab-500 px-4 py-1.5">{secetub && secetub.find(e => e.id === Edus.Secteur_etab)?.Secteur_edu}</span></p>
                    <p className="p-2  text-sm px-5 cursor-default w-full flex items-center"><span className="w-6/12">Nature Etablissement :</span> <span className="w-5/12 text-center text-base ml-5 border-b border-fieldDrab-500 px-4 py-1.5">{nature && nature.find(e => e.id === Edus.Nature_etab)?.Nature_etab}</span></p>
                    <p className="p-2  text-sm px-5 cursor-default w-full flex items-center"><span className="w-6/12">Categorie Etablissement :</span> <span className="w-5/12 text-center text-base ml-5 border-b border-fieldDrab-500 px-4 py-1.5">{categorie && categorie.find(e => e.id === Edus.Categorie_etab)?.Categorie_etab}</span></p>
                    <p className="p-2  text-sm px-5 cursor-default w-full flex items-center"><span className="w-6/12">Type Etablissement :</span> <span className="w-5/12 text-center text-base ml-5 border-b border-fieldDrab-500 px-4 py-1.5">{type && type.find(e => e.id === Edus.Type_etab)?.Type_etab}</span></p>
                    <p className="p-2  text-sm px-5 cursor-default w-full flex items-center"><span className="w-6/12">Fonctionnel :</span> <span className="w-5/12 text-center text-base ml-5 border-b border-fieldDrab-500 px-4 py-1.5">{Edus?.Fonctionne}</span></p>
                </div>
                <div className="base-info my-10 shadow-md shadow-gray-100 p-3">
                    <h1 className="text-xl mb-5 w-fit border-b border-fieldDrab-500">Localiser l’etablissement: </h1>
                    <p className="p-2  text-sm px-5 cursor-default w-full flex items-center"><span className="w-6/12">Region : </span><span className="w-5/12 text-center text-base ml-5 border-b border-fieldDrab-500 px-4 py-1.5">{region}</span></p>
                    <p className="p-2  text-sm px-5 cursor-default w-full flex items-center"><span className="w-6/12">Province :</span> <span className="w-5/12 text-center text-base ml-5 border-b border-fieldDrab-500 px-4 py-1.5">{province}</span></p>
                    <p className="p-2  text-sm px-5 cursor-default w-full flex items-center"><span className="w-6/12">Commune Fr :</span> <span className="w-5/12 text-center text-base ml-5 border-b border-fieldDrab-500 px-4 py-1.5">{commune && commune?.find(e => e.id === Edus.Code_commune)?.Commune_fr}</span></p>
                </div>
                </div>
                <div className="map w-full md:w-7/12 h-full min-h-screen md:fixed right-0 bg-fieldDrab-300 text-3xl">
              { Edus &&
              <div className='h-full w-full'><Map position={[parseFloat(Edus?.Latitude), parseFloat(Edus?.Longitude)]} /></div>}
          
                </div>
            </div>
        </>
    );
}

export default ShowEducation;