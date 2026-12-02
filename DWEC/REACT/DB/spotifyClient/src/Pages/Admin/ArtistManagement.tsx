import { useEffect, useState } from "react";
import type { GETArtist } from "../../APIManagement/Artists/Interfaces/Artists";
import type { ArtistCreate } from "../../APIManagement/Artists/Interfaces/ArtistCreate";
import { PostArtist } from "../../APIManagement/Artists/PostArtist";
import { PutArtist } from "../../APIManagement/Artists/PutArtist";
import { ENV } from "../../Config/env";
import AddArtistForm from "../../Components/Artists/AddArtistForm";
import type { ArtistFormState } from "./Types/ArtistFormState";

const ArtistManagement = () => {
    const [artists, setArtists] = useState<GETArtist[]>([]);
    const [artistForm, setArtistForm] = useState<ArtistFormState>({ mode: "none" });

    async function carregarDadesArtist() {
        const resposta: Response = await fetch(`${ENV.API_BASE_URL}/artists`);
        const listArtist: GETArtist[] = await resposta.json() as GETArtist[];
        setArtists(listArtist);
    }

    useEffect(() => {
        carregarDadesArtist();
    }, []);

    async function saveArtist(artist: ArtistCreate) {
        await PostArtist(artist);
        await carregarDadesArtist();
        setArtistForm({ mode: "none" });
    }

    async function updateArtist(artist: ArtistCreate) {
        if (artistForm.mode !== "edit") {
            return;
        }

        await PutArtist(artist, artistForm.artist.id);
        await carregarDadesArtist();
        setArtistForm({ mode: "none" });
    }

    return (
        <>
            <main>
                <h1>Llistat d'artistes</h1>
                <aside className="lists-panel">
                    <section className="list-panel">
                        <h2>Artistes</h2>
                        {artists.length > 0 ?
                            <table>
                                <tbody>
                                    {artists.map((artist) => (
                                        <tr key={artist.id}>
                                            <td>{artist.name}</td>
                                            <td>
                                                <button
                                                    type="button"
                                                    onClick={() => setArtistForm({ mode: "edit", artist })}
                                                >
                                                    Edit
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            : <p>No hi ha artistes disponibles</p>
                        }
                    </section>
                </aside>
            </main>
            {artistForm.mode === "new" ?
                <AddArtistForm key="new" submit={saveArtist} />
                : artistForm.mode === "edit" ?
                    <AddArtistForm
                        key={artistForm.artist.id}
                        artist={artistForm.artist}
                        submit={updateArtist}
                    />
                    : <button
                        className="add-song-button"
                        onClick={() => setArtistForm({ mode: "new" })}
                    >
                        Afegir
                    </button>
            }
        </>
    );
}

export default ArtistManagement;
