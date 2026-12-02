import { ENV } from "../../Config/env";
import type { ArtistCreate } from "./Interfaces/ArtistCreate";

export async function PutArtist(artist: ArtistCreate, id: string) {
    const resposta = await fetch(`${ENV.API_BASE_URL}/artists/${id}`, {
        method: "PUT",
        headers: {
            "Content-type": "application/json"
        },
        body: JSON.stringify(artist)
    });

    if (!resposta.ok) {
        throw new Error(`Error updating artist (${resposta.status})`);
    }
}
