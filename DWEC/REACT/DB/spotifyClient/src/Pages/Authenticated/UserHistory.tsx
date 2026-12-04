import { useEffect, useState } from "react";
import type { GETUserHistory } from "../../APIManagement/History/Interfaces/UserHistory";
import { ENV } from "../../Config/env";
import { getUser } from "../../Utils/getUser";

const UserHistory = () => {
    const [histories, setHistories] = useState<GETUserHistory[]>([]);

    async function carregarHistorial() {
        const resposta: Response = await fetch(
            `${ENV.API_BASE_URL}/histories/user/${getUser()}`
        );
        const listHistory: GETUserHistory[] = await resposta.json() as GETUserHistory[];
        setHistories(listHistory);
    }

    useEffect(() => {
        carregarHistorial();
    }, []);

    return (
        <section>
            <h2>Historial</h2>
            {histories.length > 0 ?
                <table>
                    <thead>
                        <tr>
                            <th>Cançó</th>
                            <th>Artista</th>
                            <th>Data</th>
                        </tr>
                    </thead>
                    <tbody>
                        {histories.map((history) => (
                            <tr key={history.id}>
                                <td>{history.trackTitle}</td>
                                <td>{history.artist}</td>
                                <td>{new Date(history.date).toLocaleString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                : <p>No hi ha reproduccions disponibles</p>
            }
        </section>
    );
}

export default UserHistory;
