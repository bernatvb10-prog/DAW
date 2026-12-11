import { ConnectionPool, IResult } from "mssql";
import sql from "mssql";
import { getConnection } from "../config/database";
import { CreateSuccessService } from "../interfaces/error/createSucessService";
import { DeleteSuccessService } from "../interfaces/error/deleteSuccessService";
import { ErrorService } from "../interfaces/error/errorService";
import { PlaylistTrack } from "../interfaces/playlistTrack/playlistTrack";
import { TrackBD } from "../interfaces/track/trackBD";
import { isValidPlaylistTrack } from "../validators/playlistTrack.validator";

export async function getTracksByPlaylistId(idPlaylist: string): Promise<TrackBD[] | undefined> {
    const pool: ConnectionPool = await getConnection();
    const playlistRequest: sql.Request = pool.request();
    playlistRequest.input("id", sql.UniqueIdentifier, idPlaylist);

    const playlistResult: IResult<{ id: string }> = await playlistRequest.query(
        "SELECT id FROM Playlist WHERE id = @id"
    );

    if (playlistResult.recordset.length === 0) {
        return undefined;
    }

    const tracksRequest: sql.Request = pool.request();
    tracksRequest.input("playlist_id", sql.UniqueIdentifier, idPlaylist);

    const tracksQuery: string = `SELECT t.id, t.title, a.name AS artist, t.duration
        FROM PlaylistTracks pt
        INNER JOIN Track t ON pt.track_id = t.id
        INNER JOIN Artist a ON t.artist_id = a.id
        WHERE pt.playlist_id = @playlist_id`;
    const tracksResult: IResult<TrackBD> = await tracksRequest.query(tracksQuery);

    return tracksResult.recordset;
}

export async function createPlaylistTrack(
    playlistTrack: PlaylistTrack
): Promise<CreateSuccessService<PlaylistTrack> | ErrorService> {
    if (!isValidPlaylistTrack(playlistTrack)) {
        return { success: false, code: 400, message: "Invalid data" };
    }

    const pool: ConnectionPool = await getConnection();
    const validationRequest: sql.Request = pool.request();
    validationRequest.input("playlist_id", sql.UniqueIdentifier, playlistTrack.playlist);
    validationRequest.input("track_id", sql.UniqueIdentifier, playlistTrack.track);

    const validationQuery: string = `SELECT
            CAST(CASE WHEN EXISTS(SELECT 1 FROM Playlist WHERE id = @playlist_id) THEN 1 ELSE 0 END AS bit) AS playlistExists,
            CAST(CASE WHEN EXISTS(SELECT 1 FROM Track WHERE id = @track_id) THEN 1 ELSE 0 END AS bit) AS trackExists,
            CAST(CASE WHEN EXISTS(
                SELECT 1 FROM PlaylistTracks
                WHERE playlist_id = @playlist_id AND track_id = @track_id
            ) THEN 1 ELSE 0 END AS bit) AS relationExists`;
    const validationResult: IResult<{
        playlistExists: boolean;
        trackExists: boolean;
        relationExists: boolean;
    }> =
        await validationRequest.query(validationQuery);
    const relations: {
        playlistExists: boolean;
        trackExists: boolean;
        relationExists: boolean;
    } | undefined =
        validationResult.recordset[0];

    if (!relations?.playlistExists || !relations.trackExists) {
        return { success: false, code: 400, message: "Invalid data" };
    }

    if (relations.relationExists) {
        return { success: false, code: 409, message: "Track already exists in playlist" };
    }

    const request: sql.Request = pool.request();
    request.input("playlist_id", sql.UniqueIdentifier, playlistTrack.playlist);
    request.input("track_id", sql.UniqueIdentifier, playlistTrack.track);

    const queryText: string = `INSERT INTO PlaylistTracks(playlist_id, track_id)
        VALUES(@playlist_id, @track_id)`;
    await request.query(queryText);

    return { success: true, code: 201, data: playlistTrack };
}

export async function deletePlaylistTrack(
    idPlaylist: string,
    idTrack: string
): Promise<DeleteSuccessService | ErrorService> {
    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();
    request.input("playlist_id", sql.UniqueIdentifier, idPlaylist);
    request.input("track_id", sql.UniqueIdentifier, idTrack);

    const queryText: string = `DELETE FROM PlaylistTracks
        WHERE playlist_id = @playlist_id AND track_id = @track_id`;
    const result: IResult<number> = await request.query(queryText);

    if (result.rowsAffected[0] === 0) {
        return { success: false, code: 404, message: "PlaylistTrack not found" };
    }

    return { success: true, code: 204 };
}
