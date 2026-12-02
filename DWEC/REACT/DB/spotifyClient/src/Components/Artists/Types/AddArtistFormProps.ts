import type { ArtistCreate } from "../../../APIManagement/Artists/Interfaces/ArtistCreate";
import type { GETArtist } from "../../../APIManagement/Artists/Interfaces/Artists";

export interface AddArtistFormProps {
    artist?: GETArtist;
    submit: (artist: ArtistCreate) => Promise<void>;
}
