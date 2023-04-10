import { useContext } from "react";
import { Navigate } from "react-router-dom";
import AuthContext from "../context/AuthContext";

function AdminRoute({children}) {
    let { user } = useContext(AuthContext)
    if (!user.isAdmin) {
        return <Navigate to={'/list-education'} replace state={'You do not have permissions to access'} />
    }
    return children;
}

export default AdminRoute;