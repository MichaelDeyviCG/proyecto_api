import bcrypt, { compare } from "bcrypt";

export const hashPassword = async(psasword) => {
    const salt = await bcrypt.genSalt(10)
    return bcrypt.hash(psasword, salt)
}

export const comparePassword = async(password, hash) => {
    return bcrypt.compare(password, hash)
}