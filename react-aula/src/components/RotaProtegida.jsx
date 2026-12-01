import { Navigate } from "react-router-dom";

export default function RotaProtegida({ children }) {

    const { usuario } = useContext(AuthContext);

    if (!usuario) {

        return <Navigate to="/login" />;

    }

    return children;
}
