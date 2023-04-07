import { useState } from "react";

function Form4() {
    const [checkedSecteur, setCheckedSecteur] = useState({
        pp: false,
        sp: false,
        prv: false,
        tra: false,
    })
    const [checkedNature, setCheckedNature] = useState({
        ss: false,
        au: false,
        com: false,
        ly: false,
        coll: false,
        coll_ly: false,
        pr: false,
        sd: false,
        pr_sd: false,
    })
    // const changeHandler = (e) => {
        // setCheckedSecteur((prev) => ({...prev, [e.target.title] : !prev.e.target.title}))
    //     console.log(checkedSecteur);
    // }
    return ( 
        <>
            <div className="container mx-auto px-5 py-6">
                <div className="title w-1/4">
                    <p className="text-xl my-1">Choisir le secteur et nature d'etablissement</p>
                    <p className="text-gray-400 text-sm my-1">Veuillez saisir tout les information sous-dessous</p>
                </div>
                <p className="text-lg w-1/5 my-6">Sélectionner le Secteur d’etablissement</p>
                {/* grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 */}
                <div className="secteur grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-5 w-5/6">
                {/* <div className="secteur flex flex-wrap gap-6 mt-5"> */}
                    <label htmlFor="pp" title="pp" className={`${checkedSecteur.pp ? 'text-white bg-mainColor' : 'text-black bg-[#F9F0D6]'} px-12 py-3 text-center rounded-md`}>
                        Primaire Public
                        <input type="radio" name="secteur" id="pp" value="Primaire Public" className="hidden" onChange={(e) => setCheckedSecteur((prev) => ({...!prev, [e.target.id] : true}))} />
                    </label>
                    <label htmlFor="sp" className={`${checkedSecteur.sp ? 'text-white bg-mainColor' : 'text-black bg-[#F9F0D6]'} px-12 py-3 text-center rounded-md`}>
                        Secondaire Public
                        <input type="radio" name="secteur" id="sp" value="Secondaire Public" className="hidden" onChange={(e) => setCheckedSecteur((prev) => ({...!prev, [e.target.id] : true}))}/>
                    </label>
                    <label htmlFor="prv" className={`${checkedSecteur.prv ? 'text-white bg-mainColor' : 'text-black bg-[#F9F0D6]'} px-12 py-3 text-center rounded-md`}>
                        Privé
                        <input type="radio" name="secteur" id="prv" value="Privé" className="hidden" onChange={(e) => setCheckedSecteur((prev) => ({...!prev, [e.target.id] : true}))} />
                    </label>
                    <label htmlFor="tra" className={`${checkedSecteur.tra ? 'text-white bg-mainColor' : 'text-black bg-[#F9F0D6]'} px-12 py-3 text-center rounded-md`}>
                        Traditionnel
                        <input type="radio" name="secteur" id="tra" value="Traditionnel" className="hidden" onChange={(e) => setCheckedSecteur((prev) => ({...!prev, [e.target.id] : true}))} />
                    </label>
                </div>
                <p className="text-lg w-1/5 my-6">Sélectionner le Nature d’etablissement</p>
                <div className="nature grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-5 w-4/6">
                <label htmlFor="ss" className={`${checkedNature.ss ? 'text-white bg-mainColor' : 'text-black bg-[#F9F0D6]'} px-12 py-3 text-center rounded-md`}>
                        Secteur Scolaire
                        <input type="radio" name="nature" id="ss" value="Secteur Scolaire" className="hidden" onChange={(e) => setCheckedNature((prev) => ({...!prev, [e.target.id] : true}))} />
                    </label>
                    <label htmlFor="au" className={`${checkedNature.au ? 'text-white bg-mainColor' : 'text-black bg-[#F9F0D6]'} px-12 py-3 text-center rounded-md`}>
                        Autonome
                        <input type="radio" name="nature" id="au" value="Secondaire Public" className="hidden" onChange={(e) => setCheckedNature((prev) => ({...!prev, [e.target.id] : true}))}/>
                    </label>
                    <label htmlFor="com" className={`${checkedNature.com ? 'text-white bg-mainColor' : 'text-black bg-[#F9F0D6]'} px-12 py-3 text-center rounded-md`}>
                        Communautaire
                        <input type="radio" name="nature" id="com" value="Communautaire" className="hidden" onChange={(e) => setCheckedNature((prev) => ({...!prev, [e.target.id] : true}))} />
                    </label>
                    <label htmlFor="ly" className={`${checkedNature.ly ? 'text-white bg-mainColor' : 'text-black bg-[#F9F0D6]'} px-12 py-3 text-center rounded-md`}>
                        Lycée
                        <input type="radio" name="nature" id="ly" value="Lycée" className="hidden" onChange={(e) => setCheckedNature((prev) => ({...!prev, [e.target.id] : true}))} />
                    </label>
                    <label htmlFor="coll" className={`${checkedNature.coll ? 'text-white bg-mainColor' : 'text-black bg-[#F9F0D6]'} px-12 py-3 text-center rounded-md`}>
                        Collége
                        <input type="radio" name="nature" id="coll" value="Collége" className="hidden" onChange={(e) => setCheckedNature((prev) => ({...!prev, [e.target.id] : true}))} />
                    </label>
                    <label htmlFor="coll_ly" className={`${checkedNature.coll_ly ? 'text-white bg-mainColor' : 'text-black bg-[#F9F0D6]'} px-12 py-3 text-center rounded-md`}>
                        Collége / Lycée
                        <input type="radio" name="nature" id="coll_ly" value="Collége_Lycée" className="hidden" onChange={(e) => setCheckedNature((prev) => ({...!prev, [e.target.id] : true}))} />
                    </label>
                    <label htmlFor="pr" className={`${checkedNature.pr ? 'text-white bg-mainColor' : 'text-black bg-[#F9F0D6]'} px-12 py-3 text-center rounded-md`}>
                        Primaire
                        <input type="radio" name="nature" id="pr" value="Primaire" className="hidden" onChange={(e) => setCheckedNature((prev) => ({...!prev, [e.target.id] : true}))} />
                    </label>
                    <label htmlFor="sd" className={`${checkedNature.sd ? 'text-white bg-mainColor' : 'text-black bg-[#F9F0D6]'} px-12 py-3 text-center rounded-md`}>
                        Secondaire
                        <input type="radio" name="nature" id="sd" value="Secondaire" className="hidden" onChange={(e) => setCheckedNature((prev) => ({...!prev, [e.target.id] : true}))} />
                    </label>
                    <label htmlFor="pr_sd" className={`${checkedNature.pr_sd ? 'text-white bg-mainColor' : 'text-black bg-[#F9F0D6]'} px-12 py-3 text-center rounded-md`}>
                        Primaire / Secondaire
                        <input type="radio" name="nature" id="pr_sd" value="Primaire_Secondaire" className="hidden" onChange={(e) => setCheckedNature((prev) => ({...!prev, [e.target.id] : true}))} />
                    </label>
                </div>
            </div>
        </>
    );
}

export default Form4;