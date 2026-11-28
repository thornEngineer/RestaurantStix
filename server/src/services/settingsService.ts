import prisma from "../config/prisma";
import { UpdateSettingsDto } from "../types/settingsTypes";

class SettingsService {
  async getSettings(userId: string) {
    let settings = await prisma.userSettings.findUnique({
      where: {
        userId,
      },
    });

    if (!settings) {
      settings = await prisma.userSettings.create({
        data: {
          userId,
        },
      });
    }
    return settings;
  }

  async updateSettings(userId: string, data: UpdateSettingsDto) {
    await this.getSettings(userId);

    return prisma.userSettings.update({
      where: {
        userId,
      },
      data,
    });
  }
}

export default new SettingsService();
