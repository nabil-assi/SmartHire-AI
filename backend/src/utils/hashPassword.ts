import bcrypt from 'bcrypt';
export const hashPassword = async (plainText: string): Promise<string> => {
    const saltRound: number = 10;
    try {
        const hashedPassword: string = await bcrypt.hash(plainText, saltRound);
        return hashedPassword;
    } catch (error) {
        console.error(`Error during hashing: ${error}`);
        throw new Error("Failed to secure password");
    }
}

