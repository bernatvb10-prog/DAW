import { ENV } from "../../Config/env";
import type { PlaylistCreate } from "./Interfaces/PlaylistCreate";

export async function PostPlaylist(playlist: PlaylistCreate) {
    const resposta = await fetch(`${ENV.API_BASE_URL}/playlists`, {
        method: "POST",
        headers: {
            "Content-type": "application/json"
        },
        body: JSON.stringify(playlist)
    });

    if (!resposta.ok) {
        throw new Error(`Error creating playlist (${resposta.status})`);
    }
}
