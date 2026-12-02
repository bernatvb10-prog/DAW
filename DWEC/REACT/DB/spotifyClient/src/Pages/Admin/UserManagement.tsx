import { useEffect, useState } from "react";
import type { GETUser } from "../../APIManagement/Users/Interfaces/User";
import { ENV } from "../../Config/env";

const UserManagement = () => {
    const [users, setUsers] = useState<GETUser[]>([]);

    async function carregarDadesUser() {
        const resposta: Response = await fetch(`${ENV.API_BASE_URL}/users`);
        const listUser: GETUser[] = await resposta.json() as GETUser[];
        setUsers(listUser);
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
                    {users.length > 0 ?
                        <table>
                            <tbody>
                                {users.map((user) => (
                                    <tr key={user.id}>
                                        <td>{user.email}</td>
                                        <td>{user.country}</td>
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
