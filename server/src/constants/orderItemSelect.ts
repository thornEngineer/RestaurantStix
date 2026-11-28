export const orderItemSelect = {
  id: true,
  createdAt: true,
  updatedAt: true,

  quantity: true,
  price: true,

  menuItem: {
    select: {
      id: true,
      name: true,
      price: true,
    },
  },
};
