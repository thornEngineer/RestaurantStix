import { generateSecret, verify } from "otplib";

export const generateTwoFactorSecret = () => {
  return generateSecret();
};

export const verifyTwoFactorCode = async (secret: string, code: string) => {
  const result = await verify({
    secret,
    token: code,
  });

  return result.valid;
};
