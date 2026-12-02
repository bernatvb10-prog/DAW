import { ConnectionPool, IResult } from "mssql";
import sql from "mssql";
import { getConnection } from "../config/database";
import { Country } from "../interfaces/country/country";
import { CountryBD } from "../interfaces/country/countryBD";
import { CreateSuccessService } from "../interfaces/error/createSucessService";
import { ErrorService } from "../interfaces/error/errorService";
import { UpdateSuccessService } from "../interfaces/error/updateSuccessService";
import { isValidCountry } from "../validators/country.validator";

export async function getAllCountries(): Promise<CountryBD[]> {
    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();

    const queryText: string = `SELECT id, name AS nom FROM Country`;
    const result: IResult<CountryBD> = await request.query(queryText);
    return result.recordset;
}

export async function getCountryById(idCountry: string): Promise<CountryBD | undefined> {
    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();
    request.input("id", sql.UniqueIdentifier, idCountry);

    const queryText: string = `SELECT id, name AS nom FROM Country WHERE id = @id`;
    const result: IResult<CountryBD> = await request.query(queryText);
    return result.recordset[0];
}

export async function createCountry(country: Country): Promise<CreateSuccessService | ErrorService> {
    if (!isValidCountry(country)) {
        return { success: false, code: 400, message: "Invalid data" };
    }

    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();
    const name: string = country.nom.trim().replace(/\s+/g, " ");
    request.input("name", sql.NVarChar, name);

    const queryText: string = `INSERT INTO Country(name) VALUES(@name)`;
    const result: IResult<number> = await request.query(queryText);

    return { success: true, code: 201, data: result.rowsAffected[0] };
}

export async function putCountryById(
    country: Country,
    idCountry: string
): Promise<UpdateSuccessService<CountryBD> | ErrorService> {
    if (!isValidCountry(country)) {
        return { success: false, code: 400, message: "Invalid data" };
    }

    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();
    const name: string = country.nom.trim().replace(/\s+/g, " ");
    request.input("name", sql.NVarChar, name);
    request.input("id", sql.UniqueIdentifier, idCountry);

    const queryText: string = `UPDATE Country SET name = @name WHERE id = @id`;
    const result: IResult<number> = await request.query(queryText);

    if (result.rowsAffected[0] === 0) {
        return { success: false, code: 404, message: "Country not found" };
    }

    return { success: true, code: 200, data: result.rowsAffected[0] };
}
