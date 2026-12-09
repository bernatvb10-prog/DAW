import { Link, Outlet } from "react-router";

const AuthenticatedUser = () => {
    return (
        <main>
            <h1>Usuari Autenticat</h1>
            <nav>
                <Link to="/AuthenticatedUser/Play">Reproductor</Link>
                <Link to="/AuthenticatedUser/History">Historial</Link>
                <Link to="/AuthenticatedUser/Playlist">Llistes de reproducció</Link>
            </nav>
            <Outlet />
        </main>
    );
}

export default AuthenticatedUser;
