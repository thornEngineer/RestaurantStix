import api from "../../../api/interceptor";

export const uploadDishImageService = async (id: string, file: File) => {
  const formData = new FormData();

  formData.append("image", file);

  const { data } = await api.put(`/menu-items/${id}/image`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return data.menuItem;
};
