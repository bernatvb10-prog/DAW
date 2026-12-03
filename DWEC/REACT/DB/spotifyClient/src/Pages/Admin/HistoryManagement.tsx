import { useEffect, useState } from "react";
import type { GETHistory } from "../../APIManagement/History/Interfaces/History";
import { ENV } from "../../Config/env";

const HistoryManagement = () => {
    const [histories, setHistories] = useState<GETHistory[]>([]);

    async function carregarDadesHistory() {
        const resposta: Response = await fetch(`${ENV.API_BASE_URL}/histories`);
        const listHistory: GETHistory[] = await resposta.json() as GETHistory[];
        setHistories(listHistory);
    }

    useEffect(() => {
        carregarDadesHistory();
    }, []);

    return (
        <main>
            <h1>Llistat global de reproduccions</h1>
            <aside className="lists-panel">
                <section className="list-panel">
                    <h2>Historial</h2>
                    {histories.length > 0 ?
                        <table>
                            <thead>
                                <tr>
                                    <th>Usuari</th>
                                    <th>Cançó</th>
                                    <th>Artista</th>
                                    <th>Data</th>
                                </tr>
                            </thead>
                            <tbody>
                                {histories.map((history) => (
                                    <tr key={history.id}>
                                        <td>{history.userEmail}</td>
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
            </aside>
        </main>
    );
}

export default HistoryManagement;
