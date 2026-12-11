import { useEffect, useState } from "react";
import type { GETPlaylist } from "../../APIManagement/Playlists/Interfaces/Playlist";
import type { GETTrack } from "../../APIManagement/Tracks/Interfaces/Track";
import ListPlaylists from "../../Components/Playlists/ListPlaylists";
import PlaylistSongs from "../../Components/Playlists/PlaylistSongs";
import AddPlaylistForm from "../../Components/Playlists/AddPlaylistForm";
import type { PlaylistCreate } from "../../APIManagement/Playlists/Interfaces/PlaylistCreate";
import { DeletePlaylist } from "../../APIManagement/Playlists/DeletePlaylist";
import { DeletePlaylistTrack } from "../../APIManagement/Playlists/DeletePlaylistTrack";
import { PostPlaylist } from "../../APIManagement/Playlists/PostPlaylist";
import { PutPlaylist } from "../../APIManagement/Playlists/PutPlaylist";
import { ENV } from "../../Config/env";
import { getUser } from "../../Utils/getUser";

const UserPlaylists = () => {
    const [playlists, setPlaylists] = useState<GETPlaylist[]>([]);
    const [selectedPlaylist, setSelectedPlaylist] = useState<GETPlaylist | null>(null);
    const [playlistTracks, setPlaylistTracks] = useState<GETTrack[]>([]);
    const [playlistError, setPlaylistError] = useState<string | null>(null);
    const [loadingPlaylist, setLoadingPlaylist] = useState(false);
    const [addingPlaylist, setAddingPlaylist] = useState(false);
    const [editingPlaylist, setEditingPlaylist] = useState<GETPlaylist | null>(null);
    const [deleteError, setDeleteError] = useState<string | null>(null);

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

    async function savePlaylist(playlist: PlaylistCreate) {
        await PostPlaylist(playlist);
        await carregarDadesPlaylist();
        setAddingPlaylist(false);
    }

    function editPlaylist(playlist: GETPlaylist) {
        setAddingPlaylist(false);
        setEditingPlaylist(playlist);
    }

    async function updatePlaylist(playlist: PlaylistCreate) {
        if (!editingPlaylist) {
            return;
        }

        await PutPlaylist(playlist, editingPlaylist.id);
        await carregarDadesPlaylist();
        if (selectedPlaylist?.id === editingPlaylist.id) {
            setSelectedPlaylist({ ...selectedPlaylist, title: playlist.title });
        }
        setEditingPlaylist(null);
    }

    async function deletePlaylist(playlist: GETPlaylist) {
        setDeleteError(null);
        try {
            await DeletePlaylist(playlist.id);
            await carregarDadesPlaylist();
            if (selectedPlaylist?.id === playlist.id) {
                setSelectedPlaylist(null);
                setPlaylistTracks([]);
            }
        } catch (error) {
            setDeleteError(
                error instanceof Error
                    ? `No s'ha pogut eliminar la playlist: ${error.message}`
                    : "No s'ha pogut eliminar la playlist"
            );
        }
    }

    async function deleteTrack(track: GETTrack) {
        if (!selectedPlaylist) {
            return;
        }

        setPlaylistError(null);
        try {
            await DeletePlaylistTrack(selectedPlaylist.id, track.id);
            await seleccionarPlaylist(selectedPlaylist);
        } catch (error) {
            setPlaylistError(
                error instanceof Error
                    ? `No s'ha pogut treure la cançó: ${error.message}`
                    : "No s'ha pogut treure la cançó de la playlist"
            );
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
                    {deleteError && <p role="alert">{deleteError}</p>}
                    {playlists.length > 0 ?
                        <ListPlaylists
                            playlists={playlists}
                            onSelect={seleccionarPlaylist}
                            onEdit={editPlaylist}
                            onDelete={deletePlaylist}
                        />
                        : <p>No hi ha llistes de reproducció disponibles</p>
                    }
                </section>
                {selectedPlaylist && (
                    <PlaylistSongs
                        title={selectedPlaylist.title}
                        tracks={playlistTracks}
                        loading={loadingPlaylist}
                        error={playlistError}
                        onDelete={deleteTrack}
                    />
                )}
            </aside>
            {editingPlaylist ? (
                <AddPlaylistForm
                    key={editingPlaylist.id}
                    user={getUser()}
                    playlist={editingPlaylist}
                    submit={updatePlaylist}
                />
            ) : addingPlaylist ? (
                <AddPlaylistForm user={getUser()} submit={savePlaylist} />
            ) : (
                <button className="add-song-button" onClick={() => setAddingPlaylist(true)}>
                    Afegir
                </button>
            )}
        </main>
    );
}

export default UserPlaylists;
