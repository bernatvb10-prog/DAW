import type { GETArtist } from "../../../APIManagement/Artists/Interfaces/Artists";

export type ArtistFormState =
    | { mode: "none" }
    | { mode: "new" }
    | { mode: "edit"; artist: GETArtist };
