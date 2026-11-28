export const menuItemSelect = {
  id: true,
  name: true,
  description: true,

  image: true,
  imageFileId: true,

  price: true,
  status: true,

  categoryId: true,

  createdAt: true,
  updatedAt: true,

  category: {
    select: {
      id: true,
      name: true,
    },
  },
};
