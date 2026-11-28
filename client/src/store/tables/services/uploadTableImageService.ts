import api from "../../../api/interceptor";

export const uploadTableImageService = async (id: string, file: File) => {
  const formData = new FormData();

  formData.append("image", file);

  const { data } = await api.put(`/restaurant-tables/${id}/image`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return data.restaurantTable;
};
