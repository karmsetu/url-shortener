import { eq } from 'drizzle-orm';
import db from '../db';
import { usersTable } from '../model';

export async function getUserByEmail(email: string) {
    try {
        const [existingUser] = await db
            .select({
                id: usersTable.id,
                firstname: usersTable.firstname,
                lastname: usersTable.lastname,
                email: usersTable.email,
                password: usersTable.password,
                salt: usersTable.salt,
            })
            .from(usersTable)
            .where(eq(usersTable.email, email));

        return existingUser;
    } catch (error) {
        throw error;
    }
}

export async function createUser(params: typeof usersTable.$inferInsert) {
    try {
        const [user] = await db
            .insert(usersTable)
            .values(params)
            .returning({ id: usersTable.id });

        return user;
    } catch (error) {
        throw error;
    }
}
