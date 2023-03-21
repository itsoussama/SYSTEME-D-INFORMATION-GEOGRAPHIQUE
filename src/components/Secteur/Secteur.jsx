import userImg from './../../assets/user.png'
import pattern from './../../assets/pattern.svg'
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {faGraduationCap, faHeartPulse} from '@fortawesome/free-solid-svg-icons'
function Secteur() {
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
                    <div className="head flex justify-between items-center">
                        <div className="text text-2xl">
                            Hello, User
                        </div>

                        <div className="user-img flex justify-center items-center bg-[#D9D9D9] rounded-full w-14 h-14">
                            <img src={userImg} alt="" />
                        </div>
                    </div>
                    <div className="select-secteur flex justify-center items-center flex-col h-[85vh] md:h-5/6">
                        <p className='text-4xl'>Choisir un secteur:</p>
                        <Link to={'/secteur-edu'} className='px-14 py-3 my-5 w-72 md:w-96 text-center bg-mainColor hover:bg-mainColorHover duration-300 text-white text-2xl rounded-md'><FontAwesomeIcon icon={faGraduationCap} className='mr-3 text-3xl' />Education</Link>
                        <Link to={'/secteur-sante'} className='px-14 py-3 w-72 md:w-96 text-center bg-mainColor hover:bg-mainColorHover duration-300 text-white text-2xl rounded-md'><FontAwesomeIcon icon={faHeartPulse} className='mr-3 text-3xl'/>Santé</Link>
                    </div>
                </div>
            </div>
        </>
     );
}

export default Secteur;