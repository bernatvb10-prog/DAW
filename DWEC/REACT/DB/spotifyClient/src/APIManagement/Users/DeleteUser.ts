import { ENV } from "../../Config/env";

export async function DeleteUser(id: string) {
    const resposta = await fetch(`${ENV.API_BASE_URL}/users/${id}`, {
        method: "DELETE"
    });

    if (!resposta.ok) {
        throw new Error(`Error deleting user (${resposta.status})`);
    }
}
