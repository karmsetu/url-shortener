import { eq } from 'drizzle-orm';
import db from '../db';
import { urlsTable } from '../model';

export async function createUrl(
    values: Pick<
        typeof urlsTable.$inferInsert,
        'shortCode' | 'targetURL' | 'userId'
    >
) {
    const [result] = await db.insert(urlsTable).values(values).returning({
        id: urlsTable.id,
        shortCode: urlsTable.shortCode,
        targetURL: urlsTable.targetURL,
    });

    return result;
}

export async function getUrl(code: string) {
    const [result] = await db
        .select({ targetURL: urlsTable.targetURL })
        .from(urlsTable)
        .where(eq(urlsTable.shortCode, code));
    return result;
}

export async function getAllURLS(userID: string) {
    const codes = await db
        .select()
        .from(urlsTable)
        .where(eq(urlsTable.userId, userID));
    return codes;
}
