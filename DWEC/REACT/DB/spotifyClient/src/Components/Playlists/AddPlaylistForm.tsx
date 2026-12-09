import { useState, type SubmitEvent } from "react";
import type { PlaylistCreate } from "../../APIManagement/Playlists/Interfaces/PlaylistCreate";
import type { AddPlaylistFormProps } from "./Types/AddPlaylistFormProps";

const AddPlaylistForm = ({ user, submit }: AddPlaylistFormProps) => {
    const [error, setError] = useState<string | null>(null);

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        const dades = new FormData(event.currentTarget);
        const playlist: PlaylistCreate = {
            title: String(dades.get("title") ?? "").trim(),
            user
        };

        setError(null);
        try {
            await submit(playlist);
        } catch (submitError) {
            setError(
                submitError instanceof Error
                    ? submitError.message
                    : "Error creant la playlist"
            );
        }
    }

    return (
        <>
            <h2>Afegir playlist</h2>
            <form onSubmit={handleSubmit}>
                <p>
                    <label>
                        Títol:
                        <input type="text" name="title" required />
                    </label>
                </p>
                {error && <p role="alert">{error}</p>}
                <button type="submit">Desa</button>
            </form>
        </>
    );
}

export default AddPlaylistForm;
