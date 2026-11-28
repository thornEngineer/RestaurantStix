export const reservationSelect = {
  id: true,
  customerName: true,
  phone: true,
  guests: true,
  reservationDate: true,
  reservationStatus: true,
  createdAt: true,
  updatedAt: true,

  restaurantTable: {
    select: {
      id: true,
      number: true,
      capacity: true,
      restaurantStatusTable: true,
    },
  },
};
