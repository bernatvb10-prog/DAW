import { Response, Request } from "express";
import { createCountry, getAllCountries, getCountryById, putCountryById } from "../Services/countryService";
import { CountryBD } from "../interfaces/country/countryBD";
import { CreateSuccessService } from "../interfaces/error/createSucessService";
import { ErrorService } from "../interfaces/error/errorService";
import { UpdateSuccessService } from "../interfaces/error/updateSuccessService";

export async function getAllCountriesController(_req: Request, res: Response): Promise<Response> {
    return res.status(200).json(await getAllCountries());
}

export async function getCountryByIdController(req: Request, res: Response): Promise<Response> {
    const country: CountryBD | undefined = await getCountryById(req.params.id as string);

    if (!country) {
        return res.status(404).json({ message: `Country not found` });
    }
    return res.status(200).json(country);
}

export async function postCountryController(req: Request, res: Response): Promise<Response> {
    const result: CreateSuccessService | ErrorService = await createCountry(req.body);

    if (!result.success) {
        const errorResult = result as ErrorService;
        return res.status(errorResult.code).json({ message: errorResult.message });
    }

    return res.status(result.code).json(result);
}

export async function putCountryController(req: Request, res: Response): Promise<Response> {
    const result: UpdateSuccessService<CountryBD> | ErrorService = await putCountryById(req.body, req.params.id as string);

    if (!result.success) {
        const errorResult = result as ErrorService;
        return res.status(errorResult.code).json({ message: errorResult.message });
    }


    return res.status(result.code).json(result);
}