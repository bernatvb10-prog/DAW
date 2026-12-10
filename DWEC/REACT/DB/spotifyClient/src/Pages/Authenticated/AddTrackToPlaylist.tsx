import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import type { GETPlaylist } from "../../APIManagement/Playlists/Interfaces/Playlist";
import { PostPlaylistTrack } from "../../APIManagement/Playlists/PostPlaylistTrack";
import { ENV } from "../../Config/env";
import { getUser } from "../../Utils/getUser";

const AddTrackToPlaylist = () => {
    const { trackId } = useParams();
    const [playlists, setPlaylists] = useState<GETPlaylist[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    useEffect(() => {
        async function carregarPlaylists() {
            try {
                const resposta = await fetch(
                    `${ENV.API_BASE_URL}/playlists/user/${getUser()}`
                );
                if (!resposta.ok) {
                    throw new Error(`Error carregant les playlists (${resposta.status})`);
                }

                const llistat: GETPlaylist[] = await resposta.json() as GETPlaylist[];
                setPlaylists(llistat);
            } catch (loadError) {
                setError(
                    loadError instanceof Error
                        ? loadError.message
                        : "Error carregant les playlists"
                );
            }
        }

        carregarPlaylists();
    }, []);

    async function afegirAPlaylist(playlist: GETPlaylist) {
        if (!trackId) {
            setError("No s'ha trobat la cançó");
            return;
        }

        setError(null);
        setSuccess(null);
        try {
            await PostPlaylistTrack({ playlist: playlist.id, track: trackId });
            setSuccess(`Cançó afegida a «${playlist.title}»`);
        } catch (addError) {
            setError(
                addError instanceof Error
                    ? addError.message
                    : "Error afegint la cançó a la playlist"
            );
        }
    }

    return (
        <main>
            <h1>Afegir cançó a playlist</h1>
            {error && <p role="alert">{error}</p>}
            {success && <p role="status">{success}</p>}
            {playlists.length > 0 ? (
                <table>
                    <tbody>
                        {playlists.map((playlist) => (
                            <tr key={playlist.id}>
                                <td>{playlist.title}</td>
                                <td>
                                    <button
                                        type="button"
                                        onClick={() => afegirAPlaylist(playlist)}
                                    >
                                        Afegir
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            ) : (
                !error && <p>No tens playlists disponibles</p>
            )}
            <Link to="/AuthenticatedUser/Play">Tornar al reproductor</Link>
        </main>
    );
}

export default AddTrackToPlaylist;
