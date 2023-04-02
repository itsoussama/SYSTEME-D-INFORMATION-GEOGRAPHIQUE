import { useContext, useState } from "react";
import userImg from "../../assets/user.png";
import AuthContext from "../../context/AuthContext";

export default function Header() {
  const { user, logoutUser } = useContext(AuthContext);
  const [isShow, setShow] = useState(false)
  return (
    <header className='flex w-full h-max justify-between py-5 px-12 bg-slate-100'>
      <h1>Dashboard</h1>
      <div className='profile flex items-center gap-3' onClick={() => { setShow((prev) => !prev)}}>
        <span className='text-xs'>Bonjour, { user.name }</span>
        <div className='user-img relative flex h-8 w-8 items-center justify-center rounded-full bg-[#D9D9D9]'>
          <img className='h-4 bg-cover' src={userImg} alt='profile' />
        {isShow && user && <button className='bg-red-500 text-white p-2 text-sm -bottom-10 absolute cursor-pointer' onClick={logoutUser}>Logout</button>}
        </div>

      </div>
    </header>
  );
}
