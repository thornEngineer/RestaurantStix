import api from "../../../api/interceptor";

export const uploadCategoryImageService = async (id: string, file: File) => {
  const formData = new FormData();

  formData.append("image", file);

  const { data } = await api.put(`/categories/${id}/image`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return data.category;
};
