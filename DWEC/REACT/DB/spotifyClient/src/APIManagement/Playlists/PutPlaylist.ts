import { ENV } from "../../Config/env";
import type { PlaylistCreate } from "./Interfaces/PlaylistCreate";

export async function PutPlaylist(playlist: PlaylistCreate, id: string) {
    const resposta = await fetch(`${ENV.API_BASE_URL}/playlists/${id}`, {
        method: "PUT",
        headers: {
            "Content-type": "application/json"
        },
        body: JSON.stringify(playlist)
    });

    if (!resposta.ok) {
        throw new Error(`Error updating playlist (${resposta.status})`);
    }
}
