import { useContext, useState } from 'react';
import AuthContext  from '../../context/AuthContext';
import userImg from './../../assets/user.png';
import { useNavigate } from 'react-router-dom';
function Header({logoutUser, user}) {
 
    const [isShow, setShow] = useState(false)
    
    return ( 
        <>
            <div className="head flex justify-between items-center">
                        <div className="text text-2xl">
                            Hello, {user?.name}
                        </div>

                        <div className="userProfile relative"  onClick={() => setShow((prev) => !prev)}>
                            <div className="user-img flex justify-center items-center bg-[#D9D9D9] rounded-full w-14 h-14">
                                <img src={userImg} alt="" />
                            </div>
                            {isShow && user && <button className='bg-red-500 text-white p-2 text-sm -bottom-10 absolute cursor-pointer' onClick={logoutUser}>Logout</button>}
                        </div>
                    </div>
        </>
    );
}

export default Header;