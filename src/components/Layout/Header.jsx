import userImg from "./../../assets/user.png";

export default function Header() {
  return (
    <header className='flex w-full h-max justify-between py-5 px-12 bg-slate-100'>
      <h1>Dashboard</h1>
      <div className='profile flex items-center gap-2'>
        <div className='user-img flex h-8 w-8 items-center justify-center rounded-full bg-[#D9D9D9]'>
          <img className='h-4 bg-cover' src={userImg} alt='profile' />
        </div>
        <span className='text-xs'>User name</span>
      </div>
    </header>
  );
}
