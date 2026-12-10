import { ENV } from "../../Config/env";
import type { PlaylistTrackCreate } from "./Interfaces/PlaylistTrackCreate";

export async function PostPlaylistTrack(playlistTrack: PlaylistTrackCreate) {
    const resposta = await fetch(`${ENV.API_BASE_URL}/playlisttracks`, {
        method: "POST",
        headers: {
            "Content-type": "application/json"
        },
        body: JSON.stringify(playlistTrack)
    });

    if (!resposta.ok) {
        throw new Error(`Error afegint la cançó a la playlist (${resposta.status})`);
    }
}
