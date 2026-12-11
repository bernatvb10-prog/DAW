import { ENV } from "../../Config/env";

export async function DeletePlaylistTrack(playlistId: string, trackId: string) {
    const resposta = await fetch(
        `${ENV.API_BASE_URL}/playlisttracks/${playlistId}/${trackId}`,
        { method: "DELETE" }
    );

    if (!resposta.ok) {
        throw new Error(`Error deleting track from playlist (${resposta.status})`);
    }
}
