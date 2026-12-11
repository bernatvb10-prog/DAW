import type { PlaylistCreate } from "../../../APIManagement/Playlists/Interfaces/PlaylistCreate";
import type { GETPlaylist } from "../../../APIManagement/Playlists/Interfaces/Playlist";

export interface AddPlaylistFormProps {
    user: string;
    playlist?: GETPlaylist;
    submit: (playlist: PlaylistCreate) => Promise<void>;
}
