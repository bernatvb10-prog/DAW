import { histories } from "../data/history/history";
import { CreateSuccessService } from "../interfaces/error/createSucessService";
import { ErrorService } from "../interfaces/error/errorService";
import { HistoryBD } from "../interfaces/history/historyBD";
import { History } from "../interfaces/history/history";
import { isValidHistory } from "../validators/history.validator";
import sql, { ConnectionPool, IResult } from "mssql";
import { getConnection } from "../config/database";


export async function getAllHistories(): Promise<{
    id: string;
    userEmail: string;
    trackTitle: string;
    artist: string;
    date: Date;
}[]> {
    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();
    const queryText: string = `SELECT h.id, u.email AS userEmail, t.title AS trackTitle,
        a.name AS artist, h.[date] AS date
        FROM History h
        INNER JOIN [User] u ON h.user_id = u.id
        INNER JOIN Track t ON h.track_id = t.id
        INNER JOIN Artist a ON t.artist_id = a.id
        ORDER BY h.[date] DESC`;

    const result: IResult<{
        id: string;
        userEmail: string;
        trackTitle: string;
        artist: string;
        date: Date;
    }> = await request.query(queryText);
    return result.recordset;
}

export async function getHistoriesByUserId(userId: string): Promise<{
    id: string;
    trackTitle: string;
    artist: string;
    date: Date;
}[]> {
    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();
    request.input("userId", sql.UniqueIdentifier, userId);

    const queryText: string = `SELECT h.id, t.title AS trackTitle, a.name AS artist,
        h.[date] AS date
        FROM History h
        INNER JOIN Track t ON h.track_id = t.id
        INNER JOIN Artist a ON t.artist_id = a.id
        WHERE h.user_id = @userId
        ORDER BY h.[date] DESC`;

    const result: IResult<{
        id: string;
        trackTitle: string;
        artist: string;
        date: Date;
    }> = await request.query(queryText);
    return result.recordset;
}

export function getHistoryById(idHistory: string): HistoryBD | undefined {
    return histories.find((h: HistoryBD) => { return h.id === idHistory });
}

export function createHistory(history: History): CreateSuccessService | ErrorService {

    if (!isValidHistory(history)) {
        return { success: false, code: 400, message: "Invalid data" };
    }


    return { success: true, code: 201, data: 1 };
}


export async function addTrackUserHistory(historyTrack: History): Promise<CreateSuccessService | ErrorService> {

    if (!isValidHistory(historyTrack)) {
        return { success: false, code: 400, message: "Invalid data" };
    }


    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();
    const queryText: string = `INSERT INTO History(user_id, track_id)
        VALUES(@user_id,@track_id)
    `;

    request.input("user_id", sql.UniqueIdentifier, historyTrack.user);
    request.input("track_id", sql.UniqueIdentifier, historyTrack.track);

    const result: IResult<number> = await request.query(queryText);

    return { success: true, code: 201, data: result.rowsAffected[0] };

}