import interieur from './../../assets/interieur.png'
import Targa from './../../assets/Targa.png'
import pattern from './../../assets/pattern.svg'
import './Login.css'
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';

function Login() {
    const [user, setUser] = useState({})
    const [errors, setErrors] = useState(false)
    //Password or username is incorrect
    const [errorMsg, setErrorMsg] = useState('')
    useEffect(() => {
        document.title = 'Chichaoua | Login'
    })
    function changeHandle(e) {
        setUser((prev) => ({...prev, [e.target.name] : e.target.value}))
    }
    function submitHandler(e) {
        e.preventDefault()
        //? I customize the port to 9000, but default port is 8000
        // fetch('127.0.0.1:9000', {
        //     //! we need csrf Token here!!
        //     method: "POST",
        //     headers: {
        //         'Content-Type' : 'application/json'
        //     },
        //     data: {
        //         'user' : user
        //     }
        // })

        console.log(user);
    }
    return ( 
        <>
            {/* Logo of Minister and Targa */}
            <div className="container mx-auto">
                <div className="flex justify-evenly px-5 pt-8 pb-7 md:pb-14">
                    <img src={Targa} alt="" className='w-36 md:w-48' />
                    <img src={interieur} alt="" className='w-36 md:w-48' />
                </div>
            </div>
            {/* Pattern */}
            <div className="overflow-hidden relative h-56">
                <div className="pattern scale-150 md:scale-100  h-full mt-5 w-full overflow-hidden">
                    <div className="title bg-[#F9F0D6] scale-[0.7] md:scale-100 absolute -left-0 md:left-0 top-1/2 -translate-y-1/2 py-5 px-0 md:px-8 w-full md:w-3/6 xl:w-2/5">
                        <p className='uppercase text-center text-lg md:text-2xl font-bold'>Programme equipements publics locaux</p>
                    </div>
                </div>
            </div>

            {/* <div className="overflow-hidden h-48">
            <div className="pattern relative h-full scale-150 mt-5 w-full overflow-hidden">
                <div className="title bg-mainColor scale-[0.6] absolute -left-5 md:left-20 top-1/2 -translate-y-1/2 py-5 px-0 md:px-8 w-full md:w-1/2">
                    <p className='uppercase text-center text-lg md:text-3xl font-medium'>Programme equipements publics locaux</p>
                </div>
            </div>
            </div> */}
            {/* Login Form */}
            <div className="container mx-auto">
                <div className="login-content relative flex flex-col md:flex-row items-center gap-2">
                    <div className="text-content flex flex-col md:w-1/2 py-10 px-5">
                        <p className='info-fr text-lg md:text-xl lg:text-2xl xl:text-3xl my-2'>Plateforme de collecte, d'actualisation et d'analyse des équipements publics locaux</p>
                        <p className='info-ar place-self-end text-lg md:text-xl lg:text-2xl xl:text-3xl my-2 text-right'>منصة جمع وتحيين وتحليل المعطيات حول المرافق العمومية المحلية</p>
                    </div>
                    <div className="login md:absolute -right-5 lg:right-12 xl:right-28 -top-9 lg:-top-20 rounded-xl w-4/5 shadow-md md:shadow md:w-6/12 lg:w-5/12 xl:w-2/6  p-8 lg:p-10 bg-[#FFFFFF80]">
                            <h1 className='text-lg font-bold md:text-3xl lg:text-4xl mb-4'>Connexion</h1>
                        {errorMsg !== '' && <div className='bg-red-300 text-red-900 p-2 my-5'>
                            {errorMsg}
                            </div>}
                        <form action="" onSubmit={submitHandler}>

                            <div className="username flex flex-col">
                                <label htmlFor="username" className='text-sm mb-1'>Identifiant</label>
                                <input type="text" name="username" id="username" required className={`p-2 border-4 ${errors ? 'border-red-500': 'border-mainColor'}  mb-5 rounded-md`} onChange={changeHandle} />
                            </div>
                            <div className="password flex flex-col">
                                <label htmlFor="password" className='text-sm mb-1'>Mot de pass</label>
                                <input type="password" name="password" id="password" required className={`p-2 border-4 ${errors ? 'border-red-500': 'border-mainColor'}  mb-5 rounded-md`} onChange={changeHandle} />
                            </div>
                            <input type="submit" value="Se Connecter" className='cursor-pointer w-full my-2 text-white text-lg bg-mainColor duration-300 hover:bg-mainColorHover py-3 rounded-md' />
                            <Link to={'/forget-password'} className='text-sm'>Mot de pass oublié?</Link>
                        </form>
                    </div>
                </div>
            </div>
            <div className="py-16 md:py-24"></div>
        </>
     );
}

export default Login;