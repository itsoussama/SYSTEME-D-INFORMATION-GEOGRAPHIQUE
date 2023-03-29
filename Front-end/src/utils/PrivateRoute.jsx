import { useContext } from "react";
import { Navigate } from "react-router-dom";
import AuthContext from "../context/AuthContext";

function PrivateRoute({children}) {
    let { user } = useContext(AuthContext)
    if (!user) {
        return <Navigate to={'/login'} replace state={'You have to login'} />
    }
    return children;
}

export default PrivateRoute;