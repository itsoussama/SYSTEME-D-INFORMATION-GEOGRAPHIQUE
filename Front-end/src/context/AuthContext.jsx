import {createContext, useState, useEffect} from 'react';
// to install jwt => npm install jwt-decode
import jwt_decode from 'jwt-decode'
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext({name : null});
export default AuthContext;

export function AuthProvider({children}) {

    // create callback fun in useState to call once time at render 
    const [authTokens, setAuthTokens] = useState(() => localStorage.getItem('authtoken') ? JSON.parse(localStorage.getItem('authtoken')) : null)
    const [user, setUser] = useState(() => localStorage.getItem('authtoken') ? jwt_decode(localStorage.getItem('authtoken')) : null)
    const [error, setError] = useState(false)
    const navigate = useNavigate()
    const loginUser = async (e) => {
        e.preventDefault()
        //? You can customize the port, default port is 8000
        let response = await fetch(`http://127.0.0.1:8000/api/token/`, {
            method: 'POST',
            headers :{
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({username: e.target.username.value, password: e.target.password.value})
        })
        
        let data = await response.json()
        if (response.status === 200) {
            setAuthTokens(data)
            
            setUser(jwt_decode(data.access));
            localStorage.setItem('authtoken', JSON.stringify(data))
            // data.then(data => setUser(jwt_decode(data.access)));
            // data.then(data => localStorage.setItem('authtoken', JSON.stringify(data)))
            setError(false)
            navigate('/')
        }else {
            setError(true)
            e.target.password.value = ''
        }
    }
    
    const logoutUser = () => {
        setAuthTokens(null)
        setUser(null)
        localStorage.removeItem('authtoken')
        navigate('/login')
    }

    const updateAuthToken = async () => {
        let response = await fetch(`http://127.0.0.1:8000/api/token/refresh/`, {
            method: 'POST',
            headers :{
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({'refresh': authTokens.refresh})
        })
        
        let data = await response.json()
        if (response.status === 200) {
            setAuthTokens(data)
            setUser(jwt_decode(data.access))
            localStorage.setItem('authtoken', JSON.stringify(data))
            setError(false)
        }else {
            logoutUser()
        }
    }
    
    useEffect(() => {
        let updateAuthInterval = setInterval(() => {
            if (authTokens) {
                updateAuthToken()
            }
        }, 1000 * 60 * 4)
        return () => {
            clearInterval(updateAuthInterval)
        }
    }, [authTokens?.access])

    const dataContext = {
        authTokens,
        user,
        loginUser,
        logoutUser,
        error,
    }
    return (
        <AuthContext.Provider value={dataContext}>
            {children }
        </AuthContext.Provider>
    )
}