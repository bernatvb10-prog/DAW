import { useEffect, useState } from "react";
import type { GETPlaylist } from "../../APIManagement/Playlists/Interfaces/Playlist";
import type { GETTrack } from "../../APIManagement/Tracks/Interfaces/Track";
import ListPlaylists from "../../Components/Playlists/ListPlaylists";
import PlaylistSongs from "../../Components/Playlists/PlaylistSongs";
import { ENV } from "../../Config/env";
import { getUser } from "../../Utils/getUser";

const UserPlaylists = () => {
    const [playlists, setPlaylists] = useState<GETPlaylist[]>([]);
    const [selectedPlaylist, setSelectedPlaylist] = useState<GETPlaylist | null>(null);
    const [playlistTracks, setPlaylistTracks] = useState<GETTrack[]>([]);
    const [playlistError, setPlaylistError] = useState<string | null>(null);
    const [loadingPlaylist, setLoadingPlaylist] = useState(false);

    async function carregarDadesPlaylist() {
        const resposta: Response = await fetch(
            `${ENV.API_BASE_URL}/playlists/user/${getUser()}`
        );
        const listPlaylist: GETPlaylist[] = await resposta.json() as GETPlaylist[];
        setPlaylists(listPlaylist);
    }

    async function seleccionarPlaylist(playlist: GETPlaylist) {
        setPlaylistError(null);
        setSelectedPlaylist(playlist);
        setPlaylistTracks([]);
        setLoadingPlaylist(true);

        try {
            const resposta: Response = await fetch(
                `${ENV.API_BASE_URL}/playlists/${playlist.id}/tracks`
            );
            if (!resposta.ok) {
                throw new Error(`Error carregant la playlist (${resposta.status})`);
            }

            const listTrack: GETTrack[] = await resposta.json() as GETTrack[];
            setPlaylistTracks(listTrack);
        } catch (error) {
            setPlaylistError(error instanceof Error ? error.message : "Error carregant la playlist");
        } finally {
            setLoadingPlaylist(false);
        }
    }

    useEffect(() => {
        carregarDadesPlaylist();
    }, []);

    return (
        <main>
            <aside className="lists-panel play-lists-panel">
                <section className="list-panel">
                    <h2>Llistes de reproducció</h2>
                    {playlists.length > 0 ?
                        <ListPlaylists playlists={playlists} onSelect={seleccionarPlaylist} />
                        : <p>No hi ha llistes de reproducció disponibles</p>
                    }
                </section>
                {selectedPlaylist && (
                    <PlaylistSongs
                        title={selectedPlaylist.title}
                        tracks={playlistTracks}
                        loading={loadingPlaylist}
                        error={playlistError}
                    />
                )}
            </aside>
        </main>
    );
}

export default UserPlaylists;
