import * as bcrypt from 'bcrypt';

const saltRounds = 10;

export function encodePassword(rawPassword: string){
    return bcrypt.hashSync(rawPassword, saltRounds)
}

export function comparePassword(rawPassword: string, hashPassword: string){
    return bcrypt.compareSync(rawPassword, hashPassword);
}