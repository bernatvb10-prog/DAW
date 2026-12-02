import { User } from "../interfaces/user/user";
import { MAXEMAIL } from "../interfaces/user/user.constants";

export function isValidUser(user: User): boolean {
    if (!user || !user.email || !user.country) {
        return false;
    }

    const email: string = user.email.trim().replace(/\s+/g, " ");

    return email.length > 0 && email.length <= MAXEMAIL;
}
