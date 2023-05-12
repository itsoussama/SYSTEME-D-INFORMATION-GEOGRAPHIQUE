import React, { useContext, useEffect, useState } from "react";
import AuthContext from "../../context/AuthContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft, faChevronRight } from "@fortawesome/free-solid-svg-icons";

export default function DataHistoryTable() {
    const { user, authTokens, logoutUser } = useContext(AuthContext)
    // const [edusChanges, setEdus] = useState(null)
    const [edusChanges, setEdusChanges] = useState(null)
    const [secteurs, setSecteurs] = useState(null)
    const [currentPage, setCurrentPage] = useState(1)
    let pageSize = 5;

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
            setEdusChanges(data)
            setCurrentPage(page)
            // setIsChecked([])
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
        let response = await fetch(`http://127.0.0.1:8000/api/deleted/edu/?page=${page}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + String(authTokens?.access)
            }
        }) 
        let data = await response.json()
        if (response.status === 200) {
            // setIsChecked([])
            setEdusChanges(data)
            let checkboxs = document.getElementsByClassName('action')
            for (let i = 0; i < checkboxs.length; i++ ) {
                checkboxs.item(i).checked = false
            }
            
        }else if (response.status === 401) {
            logoutUser()
            // window.location.reload()
        }
    }

    function handlePage(page) {
        goToPage(page)
        setCurrentPage(page)
        
    }

    useEffect(() => {
        document.title = 'Chichaoua | List Education'
        // getEdu()
        Promise.all([
            fetch(`http://127.0.0.1:8000/api/deleted/edu/`, {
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
        ])
            .then(([dataeduchange, datasecteurs]) => {
                return Promise.all([dataeduchange.json(), datasecteurs.json()])
            })
            .then(([dataeduchange, datasecteurs]) => {
                setEdusChanges(dataeduchange);
                setSecteurs(datasecteurs);
            }).catch(() => {
                // window.location.reload()
                logoutUser()
            })
        // SecteurData()
        console.log(secteurs);
    }, [])

    return (
        <>
            <div className="col-span-full flex flex-col gap-2 bg-white p-9">
            <h1 className='text-lg font-semibold sm:text-xl flex-1'>Journal des modifications</h1>
                <div className="list-content rounded-my shadow-md">
                    <div className="flex flex-col">
                        <div className="table-content overflow-x-auto sm:-mx-6 lg:-mx-8">
                            <div className="inline-block min-w-full sm:px-6 lg:px-8">
                                <div className="overflow-hidden"></div>
                                <table className="min-w-full text-left text-sm rounded-md overflow-hidden">
                                    <thead
                                        className="border-b bg-fieldDrab-500 text-white font-medium ">
                                        <tr>
                                            <th scope="col" className="px-2 py-4 w-max max-w-xs text-center"></th>
                                            <th scope="col" className="px-6 py-4 min-w-[100px] md:min-w-[200px]">Secteur</th>
                                            <th scope="col" className="px-6 py-4 min-w-[100px] md:min-w-[200px]">Date</th>
                                            <th scope="col" className="px-6 py-4 min-w-[100px] md:min-w-[200px]">Time</th>
                                            <th scope="col" className="px-6 py-4 min-w-[100px] md:min-w-[200px]">Utilisateur</th>
                                            <th scope="col" className="px-6 py-4 min-w-[100px] md:min-w-[200px]">Status</th>

                                        </tr>
                                    </thead>
                                    <tbody className="divide-y ">
                                        {
                                            edusChanges?.results?.map((edu, i) => (
                                            <tr key={i}>
                                            <td scope="col" className="px-2 py-4 w-max max-w-xs text-center">{edu.id}</td>
                                                    <td scope="col" className="px-6 py-4 min-w-[100px] md:min-w-[200px]">{ edu.secteur }</td>
                                                    {/* <td scope="col" className="px-6 py-4 min-w-[100px] md:min-w-[200px]">{secteurs && secteurs?.find(e => e.Code_secteur == edu.Code_secteur)?.Secteur }</td> */}
                                            <td scope="col" className="px-6 py-4 min-w-[100px] md:min-w-[200px]">{(new Date(edu?.moved_at)).toLocaleDateString()}</td>
                                            <td scope="col" className="px-6 py-4 min-w-[100px] md:min-w-[200px]">{(new Date(edu?.moved_at)).toLocaleTimeString('fr-FR')}</td>
                                            <td scope="col" className="px-6 py-4 min-w-[100px] md:min-w-[200px]">{edu.username}</td>
                                                    <td scope="col" className="px-6 py-4 min-w-[100px] md:min-w-[200px]">
                                                        {
                                                            edu?.action?.match(/delete/i) ? <span className="bg-red-200 py-1 px-3 text-red-700 rounded-full">{edu.action}</span> :
                                                            edu.action.match(/add/i) ? <span className="bg-green-200 py-1 px-3 text-green-700 rounded-full">{edu.action}</span> :
                                                            edu.action.match(/update/i) && <span className="bg-sky-200 py-1 px-3 text-sky-700 rounded-full">{edu.action}</span>
                                                        }
                                                    </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex mt-6 sm:mt-0 flex-col sm:flex-row items-center justify-between">
                        <div className="text-slate-400">Showing <span>{Math.ceil( currentPage * pageSize - (pageSize - 1))}</span> to <span>{Math.ceil((pageSize * currentPage) - (pageSize - edusChanges?.results?.length || 0))}</span> of <span>{ edusChanges?.count}</span></div>
                    <div className="text-center">
                    {Math.floor(edusChanges?.count / pageSize) >= 0 ?
                        <> <button disabled={!edusChanges?.previous} className={`px-4 py-2 my-5 mx-3 duration-100 ${edusChanges?.previous ? 'opacity-100' : 'opacity-0'}`} onClick={() => getPage(edusChanges.previous, currentPage - 1)}><FontAwesomeIcon className="text-fieldDrab-500" icon={faChevronLeft} /></button>
                        <button className={`px-2 py-1 mx-1 my-5 ${currentPage ===  1 ? 'border-b-2 border-fieldDrab-500' : ''}`} onClick={() => handlePage(1)}>{1}</button>
                        {currentPage > 3 ? '...' : ''}
                        {edusChanges?.count && Array.from(Array(Math.ceil(edusChanges.count / pageSize) - 1), (e, i) => i === 0  ? '' : currentPage >= i   ? i  < currentPage - 2  ? '' : <button key={i} className={`numberpage px-2 py-1 mx-1 my-5 ${currentPage === i + 1 ? 'border-b-2 border-fieldDrab-500' : ''}`} onClick={() => handlePage(i + 1)}>{i + 1}</button> : i >= currentPage - 1  ?  '' :   i === Math.ceil(edusChanges.count / pageSize) + 1 && <button key={i} className="px-2 py-1 mx-1 my-5 x" onClick={() => handlePage(i + 1)}>{i + 1}</button> )}
                        {currentPage < Math.ceil(edusChanges.count / pageSize) - 2 ? '...' : ''}
                        <button className={`px-2 py-1 mx-1 my-5 ${currentPage ===  Math.ceil(edusChanges.count / pageSize) ? 'border-b-2 border-fieldDrab-500' : ''}`} onClick={() => handlePage(Math.ceil(edusChanges.count / pageSize))}>{Math.ceil(edusChanges.count / pageSize)}</button>
                        <button disabled={!edusChanges?.next} className={`px-4 py-2 my-5 mx-3 duration-100 ${edusChanges?.next ? 'opacity-100' : 'opacity-0'}`} onClick={() => getPage(edusChanges.next, currentPage + 1)}><FontAwesomeIcon className="text-fieldDrab-500" icon={faChevronRight} /></button>
                        </>
                        : 
                        <></> 
                    } 
                 </div>
                        </div> 
            </div>
        </>
    )
} 