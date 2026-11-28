import api from "../../../api/interceptor";

export const uploadAvatarService = async (userId: string, file: File) => {
  const formData = new FormData();

  formData.append("avatar", file);

  const { data } = await api.put(`users/${userId}/avatar`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return data.user;
};
