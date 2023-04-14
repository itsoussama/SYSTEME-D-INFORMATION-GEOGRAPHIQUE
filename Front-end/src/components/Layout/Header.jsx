import { useContext, useEffect, useRef, useState } from "react";
import userImg from "../../assets/user.png";
import AuthContext from "../../context/AuthContext";

export default function Header({page}) {
  const { user, logoutUser } = useContext(AuthContext);
  const [isShow, setShow] = useState(false);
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
    <header className='flex h-max w-full justify-between bg-fieldDrab-500 py-5 px-6 text-white z-50'>
      <h1 className="text-xl font-semibold">{ page }</h1>
      <div className='profile flex items-center gap-3'>
        <span className='text-xs'>Bonjour, {user.name}</span>
        <div
          className='user-img relative flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#D9D9D9]'
          ref={profileStg}
        >
          <img
            className='pointer-events-none h-4 bg-cover'
            src={userImg}
            alt='profile'
          />
          {isShow && user && (
            <div className='profile-setting flex flex-col w-36 gap-3 bg-white'>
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
