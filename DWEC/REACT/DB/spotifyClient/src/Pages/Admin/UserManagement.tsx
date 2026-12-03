import { useEffect, useState } from "react";
import { DeleteUser } from "../../APIManagement/Users/DeleteUser";
import type { GETUser } from "../../APIManagement/Users/Interfaces/User";
import { ENV } from "../../Config/env";

const UserManagement = () => {
    const [users, setUsers] = useState<GETUser[]>([]);
    const [deleteError, setDeleteError] = useState<string | null>(null);

    async function carregarDadesUser() {
        const resposta: Response = await fetch(`${ENV.API_BASE_URL}/users`);
        const listUser: GETUser[] = await resposta.json() as GETUser[];
        setUsers(listUser);
    }

    async function deleteUser(user: GETUser) {
        setDeleteError(null);
        try {
            await DeleteUser(user.id);
            await carregarDadesUser();
        } catch (error) {
            setDeleteError(
                error instanceof Error
                    ? `No s'ha pogut eliminar l'usuari: ${error.message}`
                    : "No s'ha pogut eliminar l'usuari"
            );
        }
    }

    useEffect(() => {
        carregarDadesUser();
    }, []);

    return (
        <main>
            <h1>Llistat d'usuaris</h1>
            <aside className="lists-panel">
                <section className="list-panel">
                    <h2>Usuaris</h2>
                    {deleteError && <p role="alert">{deleteError}</p>}
                    {users.length > 0 ?
                        <table>
                            <tbody>
                                {users.map((user) => (
                                    <tr key={user.id}>
                                        <td>{user.email}</td>
                                        <td>{user.country}</td>
                                        <td>
                                            <button type="button" onClick={() => deleteUser(user)}>
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        : <p>No hi ha usuaris disponibles</p>
                    }
                </section>
            </aside>
        </main>
    );
}

export default UserManagement;
