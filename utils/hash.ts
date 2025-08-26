import { randomBytes, createHmac } from 'crypto';

export const hashPasswordWithSalt = (
    password: string,
    userSalt: undefined | string = undefined
) => {
    const salt = userSalt ?? randomBytes(256).toString('hex');
    const hashedPassword = createHmac('sha256', salt)
        .update(password)
        .digest('hex');

    return { salt, hashedPassword };
};
