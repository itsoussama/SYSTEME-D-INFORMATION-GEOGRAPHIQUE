import { useContext, useEffect, useRef, useState } from "react";
import userImg from "../../assets/user.png";
import AuthContext from "../../context/AuthContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faX } from "@fortawesome/free-solid-svg-icons";
import { menuBtn } from "../../App";

export default function Header({page, activeMenu}) {
  const { user, logoutUser } = useContext(AuthContext);
  const [isShow, setShow] = useState(false);
  const { toggelMenu, setToggelMenu } = useContext(menuBtn);
  const profileStg = useRef();

  useEffect(() => {
    window.onclick = (e) => {
      if (e.target === profileStg.current) {
        setShow(true);
      } else {
        setShow(false);
      }
    };
  });

  return (
    <header className='flex h-max w-full justify-between items-center bg-fieldDrab-500 py-5 px-6 text-white z-40'>
      {activeMenu ?
        <h1 className="text-xl font-semibold">{page}</h1> : <>
      <h1 className="hidden md:block text-xl font-semibold">{page}</h1>
      <div className="flex md:hidden gap-y-1.5 flex-col cursor-pointer" onClick={() => setToggelMenu(true)}>
        <span className={`bg-white h-1 w-8 rounded-full`}></span>
        <span className={`bg-white h-1 transition-all ease-in-out duration-200 ${toggelMenu?'w-6': 'w-8'} rounded-full`}></span>
        <span className={`bg-white h-1 transition-all ease-in-out duration-200 ${toggelMenu?'w-4': 'w-8'} rounded-full`}></span>
      {/* <FontAwesomeIcon size="2xl" icon={faX} /> */}
      </div>
        </>
      }
      <div className='profile flex items-center gap-3 z-50'>
        <span className='text-xs text-right'>Bonjour, {user.name}</span>
        <div
          className='user-img relative flex h-8 w-8 flex-shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#D9D9D9]'
          ref={profileStg}
        >
          <img
            className='pointer-events-none h-4 bg-cover'
            src={userImg}
            alt='profile'
          />
          {isShow && user && (
            <div className='profile-setting flex flex-col w-36 gap-3 bg-white z-50'>
              <span className="text-slate-500 text-sm">Profile</span>
              <span className="text-slate-500 text-sm">Setting</span>
              <hr />
              <span
                className='cursor-pointer text-red-500 text-sm'
                onClick={logoutUser}
              >
                Logout
              </span>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
