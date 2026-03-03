import * as bcrypt from 'bcrypt-ts';

export class HashMaker {
  static async hashPassword(password: string): Promise<string> {
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    console.log(password);
    console.log(hashedPassword);

    return hashedPassword;
  }

  static async comparePassword(
    password: string,
    hash: string,
  ): Promise<boolean> {
    const isMatch = await bcrypt.compare(password, hash);
    return isMatch;
  }
}
