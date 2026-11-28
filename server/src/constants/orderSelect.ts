export const orderSelect = {
  id: true,
  createdAt: true,
  updatedAt: true,

  orderNumber: true,
  customerName: true,
  phone: true,

  orderStatus: true,
  totalPrice: true,

  table: {
    select: {
      id: true,
      number: true,
    },
  },

  waiter: {
    select: {
      id: true,
      firstName: true,
      lastName: true,
      role: true,
    },
  },

  orderItems: {
    select: {
      id: true,
      quantity: true,
      price: true,

      menuItem: {
        select: {
          id: true,
          name: true,
          price: true,
        },
      },
    },
  },
};
