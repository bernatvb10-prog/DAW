import { Link, Outlet } from "react-router";

const Admin = () => {
    return (
        <main>
            <h1>Admin</h1>
            <nav>
                <Link to="/Admin/SongManagement">Gestió cançons</Link>
                <Link to="/Admin/PlaylistManagement">Gestió llistes de reproducció</Link>
                <Link to="/Admin/ArtistManagement">Gestió Artistes</Link>
                <Link to="/Admin/UserManagement">Gestió Users</Link>
                <Link to="/Admin/HistoryManagement">Gestió Historial</Link>
            </nav>
            <Outlet />
        </main>
    );
}

export default Admin;
