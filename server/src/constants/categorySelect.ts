export const categorySelect = {
  id: true,
  name: true,
  description: true,
  image: true,
  createdAt: true,
  updatedAt: true,
  _count: {
    select: {
      menuItems: true,
    },
  },
};
