import type { PlaylistCreate } from "../../../APIManagement/Playlists/Interfaces/PlaylistCreate";

export interface AddPlaylistFormProps {
    user: string;
    submit: (playlist: PlaylistCreate) => Promise<void>;
}
