
import pattern from './../../assets/pattern.svg'
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {faGraduationCap, faHeartPulse} from '@fortawesome/free-solid-svg-icons'
import Header from '../Header/Header';
import { useContext } from 'react';
import AuthContext from '../../context/AuthContext';

function Secteur() {
    
    const {user, logoutUser} = useContext(AuthContext)
    return ( 
        <>
            <div className="md:flex min-h-screen">
                <div className="overflow-hidden absolute md:relative h-screen w-full md:w-52 left-0 opacity-50 -z-[1] ">
                    {/* <div className="pattern scale-[2.5] md:scale-100  h-full mt-5 w-full overflow-hidden">
                    </div> */}
                    <img src={pattern} alt="" className='scale-[2.5] w-full h-1/2 object-cover' />
                    <img src={pattern} alt="" className='scale-[2.5] w-full h-1/2 object-cover' />
                </div>
                <div className="content p-5 w-full min-h-screen">
                    <Header logoutUser={logoutUser} user={user} />
                    <div className="select-secteur flex justify-center items-center flex-col h-[85vh] md:h-5/6">
                        <p className='text-4xl'>Choisir un secteur:</p>
                        <Link to={'/list-education'} className='px-14 py-3 my-5 w-72 md:w-96 text-center bg-mainColor hover:bg-mainColorHover duration-300 text-white text-2xl rounded-md'><FontAwesomeIcon icon={faGraduationCap} className='mr-3 text-3xl' />Education</Link>
                        <Link to={'/secteur-sante'} className='px-14 py-3 w-72 md:w-96 text-center bg-mainColor hover:bg-mainColorHover duration-300 text-white text-2xl rounded-md'><FontAwesomeIcon icon={faHeartPulse} className='mr-3 text-3xl'/>Santé</Link>
                    </div>
                </div>
            </div>
        </>
     );
}

export default Secteur;