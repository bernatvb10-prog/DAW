import { ConnectionPool, IResult } from "mssql";
import sql from "mssql";
import { getConnection } from "../config/database";
import { CreateSuccessService } from "../interfaces/error/createSucessService";
import { DeleteSuccessService } from "../interfaces/error/deleteSuccessService";
import { ErrorService } from "../interfaces/error/errorService";
import { UpdateSuccessService } from "../interfaces/error/updateSuccessService";
import { User } from "../interfaces/user/user";
import { UserBD } from "../interfaces/user/userBD";
import { isValidUser } from "../validators/user.validator";

async function getCountryId(country: string): Promise<string | undefined> {
    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();
    request.input("country", sql.NVarChar, country.trim());

    const queryText: string = `SELECT id FROM Country
        WHERE name = @country OR id = TRY_CONVERT(uniqueidentifier, @country)`;
    const result: IResult<{ id: string }> = await request.query(queryText);
    return result.recordset[0]?.id;
}

export async function getAllUsers(): Promise<UserBD[]> {
    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();

    const queryText: string = `SELECT u.id, u.email, c.name AS country
        FROM [User] u
        INNER JOIN Country c ON u.country_id = c.id`;
    const result: IResult<UserBD> = await request.query(queryText);
    return result.recordset;
}

export async function getUserById(idUser: string): Promise<UserBD | undefined> {
    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();
    request.input("id", sql.UniqueIdentifier, idUser);

    const queryText: string = `SELECT u.id, u.email, c.name AS country
        FROM [User] u
        INNER JOIN Country c ON u.country_id = c.id
        WHERE u.id = @id`;
    const result: IResult<UserBD> = await request.query(queryText);
    return result.recordset[0];
}

export async function createUser(user: User): Promise<CreateSuccessService | ErrorService> {
    if (!isValidUser(user)) {
        return { success: false, code: 400, message: "Invalid data" };
    }

    const countryId: string | undefined = await getCountryId(user.country);
    if (!countryId) {
        return { success: false, code: 400, message: "Invalid data" };
    }

    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();
    const email: string = user.email.trim().replace(/\s+/g, " ");
    request.input("email", sql.NVarChar, email);
    request.input("country_id", sql.UniqueIdentifier, countryId);

    const queryText: string = `INSERT INTO [User](email, country_id)
        VALUES(@email, @country_id)`;
    const result: IResult<number> = await request.query(queryText);

    return { success: true, code: 201, data: result.rowsAffected[0] };
}

export async function putUserById(
    user: User,
    idUser: string
): Promise<UpdateSuccessService<UserBD> | ErrorService> {
    if (!isValidUser(user)) {
        return { success: false, code: 400, message: "Invalid data" };
    }

    const countryId: string | undefined = await getCountryId(user.country);
    if (!countryId) {
        return { success: false, code: 400, message: "Invalid data" };
    }

    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();
    const email: string = user.email.trim().replace(/\s+/g, " ");
    request.input("email", sql.NVarChar, email);
    request.input("country_id", sql.UniqueIdentifier, countryId);
    request.input("id", sql.UniqueIdentifier, idUser);

    const queryText: string = `UPDATE [User]
        SET email = @email, country_id = @country_id
        WHERE id = @id`;
    const result: IResult<number> = await request.query(queryText);

    if (result.rowsAffected[0] === 0) {
        return { success: false, code: 404, message: "User not found" };
    }

    return { success: true, code: 200, data: result.rowsAffected[0] };
}

export async function deleteUser(idUser: string): Promise<DeleteSuccessService | ErrorService> {
    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();
    request.input("id", sql.UniqueIdentifier, idUser);

    const queryText: string = `DELETE FROM [User] WHERE id = @id`;
    const result: IResult<number> = await request.query(queryText);

    if (result.rowsAffected[0] === 0) {
        return { success: false, code: 404, message: "User not found" };
    }

    return { success: true, code: 204 };
}
