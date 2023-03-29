import { useContext, useEffect, useState } from "react";
import AuthContext from '../../context/AuthContext';
import userImg from './../../assets/user.png';
import './ListEducation.css'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEdit, faMinus, faPen, faPlus, faSearch, faSliders } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";

function ListEducation() {
    const {user} = useContext(AuthContext)
    const [Edus, setEdus] = useState(null)
    const [isClickSetting, setIsClickSetting] = useState(false)

    const getRegion = async () => {
        let response = await fetch(`http://127.0.0.1:8000/api/edu/`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        }) 
        let data = await response.json()
        if (response.status === 200) {
            setEdus(data)
        }else {
            setEdus([])
        }
    }
    useEffect(() => {
        getRegion()
    }, [])
    return ( 
        <>
            <div className="container mx-auto px-7 md:px-14 py-8">
                <div className="head flex justify-between items-center">
                    <p className="text-xs md:text-xl">List enquéte education</p>
                    <span className="flex items-center md:gap-5">
                        <p className="text-xs md:text-lg mr-1">Salut, {user.name}</p>
                        <div className="user-img flex justify-center items-center bg-[#D9D9D9] rounded-full w-10 h-10 md:w-12 md:h-12">
                                <img src={userImg} alt="" className="w-1/3 md:w-1/2" />
                            </div>
                    </span>
                </div>
            <div className="list-content rounded-t-lg pt-14 my-14 border-2 border-blue-300 overflow-hidden">
                <div className="flex justify-end">
                    <div className="actions flex gap-2 mb-2">
                        <div className="searchbar hidden lg:block bg-blue-200 px-2 py-1 rounded-md">
                            <FontAwesomeIcon icon={faSearch} className='text-blue-500 mr-3 text-lg ' />
                        <input type="text" name="search" className="bg-transparent focus:outline-none " />
                        <button className="bg-sky-300 p-2 rounded-md text-sm">Search</button>
                        </div>
                        <FontAwesomeIcon icon={faSearch} className='block lg:hidden text-blue-500 mr-3 text-lg p-3 border border-blue-400 rounded-md bg-sky-200 -scale-x-100' />
                        <div className="edit hidden md:flex gap-2">
                            <button className="bg-sky-200 flex justify-center items-center px-3 rounded-md border border-blue-400">
                                <FontAwesomeIcon icon={faMinus} className='text-blue-500 text-xl' />
                            </button>
                            <Link to={'add'} className="bg-sky-200 flex justify-center items-center px-3 rounded-md border border-blue-400">
                                <FontAwesomeIcon icon={faPlus} className='text-blue-500 text-xl' />
                            </Link>
                            <button className="bg-sky-200 flex justify-center items-center px-3 rounded-md mr-3 border border-blue-400">
                                <FontAwesomeIcon icon={faPen} className='text-blue-500 text-xl' />
                            </button>
                        </div>
                        <div className="setting-mobile block md:hidden relative">
                            <FontAwesomeIcon icon={faSliders} onClick={() => setIsClickSetting((prev) => !prev)} className=' text-blue-500 mr-3 text-lg p-3 border border-blue-400 rounded-md bg-sky-200 -scale-x-100' />
                            <div className={`edit absolute  -left-2/3 -translate-x-1/2 bg-blue-50 duration-150 rounded-lg ${isClickSetting? 'p-2 h-full' : 'p-0 h-0'} overflow-hidden flex gap-2`}>
                            <button className="bg-sky-200 flex justify-center items-center px-3 py-4 rounded-md border border-blue-400">
                                <FontAwesomeIcon icon={faMinus} className='text-blue-500 text-xl' />
                            </button>
                            <button className="bg-sky-200 flex justify-center items-center px-3 py-4 rounded-md border border-blue-400">
                                <Link to={'add'}><FontAwesomeIcon icon={faPlus} className='text-blue-500 text-xl' /></Link>
                            </button>
                            <button className="bg-sky-200 flex justify-center items-center px-3 py-4 rounded-md mr-3 border border-blue-400">
                                <FontAwesomeIcon icon={faPen} className='text-blue-500 text-xl' />
                            </button>
                        </div>
                        </div>
                        
                    </div>
                </div>
                <div className="flex flex-col">
                    <div className="table-content overflow-x-auto sm:-mx-6 lg:-mx-8">
                        <div className="inline-block min-w-full py-2 sm:px-6 lg:px-8">
                            <div className="overflow-hidden">
                                <table className="min-w-full text-left text-sm font-light">
                                    <thead
                                    className="border-b bg-blue-100 font-medium ">
                                    <tr>
                                    <th scope="col" className="px-6 py-4 min-w-[100px] md:min-w-[200px]">Code Etab Edu</th>
                                    <th scope="col" className="px-6 py-4 min-w-[100px] md:min-w-[200px]">Code Gresa</th>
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
                                    </tr>
                                </thead>
                        <tbody>
                            {Edus?.map((edu, i) => (
                                <tr key={i} className={`border-b ${i%2 === 0 ? 'bg-white' : 'bg-blue-50'} `}>
                                <td className="whitespace-nowrap px-6 py-4 font-medium">{edu.Code_etab_edu}</td>
                                <td className="whitespace-nowrap px-6 py-4">{edu.Code_gresa}</td>
                                <td className="whitespace-nowrap px-6 py-4">{edu.Etablissement_fr}</td>
                                <td className="whitespace-nowrap px-6 py-4">{edu.Etablissement_ar}</td>
                                <td className="whitespace-nowrap px-6 py-4">{edu.Fonctionne}</td>
                                <td className="whitespace-nowrap px-6 py-4">{edu.Nbr_enseignant_h}</td>
                                <td className="whitespace-nowrap px-6 py-4">{edu.Nbr_enseignant_f}</td>
                                <td className="whitespace-nowrap px-6 py-4">{edu.Nbr_inscrit_g}</td>
                                <td className="whitespace-nowrap px-6 py-4">{edu.Nbr_inscrit_f}</td>
                                <td className="whitespace-nowrap px-6 py-4">{edu.Code_secteur.Secteur}</td>
                                <td className="whitespace-nowrap px-6 py-4">{edu.Secteur_etab.Secteur_edu}</td>
                                <td className="whitespace-nowrap px-6 py-4">{edu.Nature_etab.Nature_etab}</td>
                                <td className="whitespace-nowrap px-6 py-4">{edu.Categorie_etab.Categorie_etab}</td>
                                <td className="whitespace-nowrap px-6 py-4">{edu.Type_etab.Type_etab}</td>
                                </tr>
                            ))}
                        </tbody>
                        </table>
                    </div>
                </div>
            </div>
            </div>
            </div>
            </div>
        </>
    );
}

export default ListEducation;