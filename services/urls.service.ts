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
