import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import "./OrderForm.scss";

import OrderInput from "./OrderInput";
import OrderSelect from "./OrderSelect";

import type { OrderFormProps } from "../../interfaces/Order.interface";
import {
  orderSchema,
  updateOrderSchema,
  type OrderFormData,
  type UpdateOrderFormData,
} from "../../schemas/Order.schema";
import { useAppDispatch, useAppSelector } from "../../store/store";
import { createOrder, updateOrder } from "../../store/orders/orderThunk";
import { OrderStatus } from "../../store/orders/enums/OrderStatus";
import { useEffect } from "react";
import { getAllTables } from "../../store/tables/tableThunk";
import { getAllDishes } from "../../store/menu/dishThunk";
import { getReservations } from "../../store/reservations/reservationThunk";

const OrderForm = ({ mode, onCancel, order }: OrderFormProps) => {
  const dispatch = useAppDispatch();

  const tables = useAppSelector((state) => state.tables.allTables);

  const employees = useAppSelector((state) => state.employees.employees);

  const dishes = useAppSelector((state) => state.menu.allDishes);

  const reservations = useAppSelector(
    (state) => state.reservations.reservations,
  );

  useEffect(() => {
    dispatch(getAllTables());
    dispatch(getAllDishes());
    dispatch(
      getReservations({
        page: 1,
        limit: 100,
        status: "PENDING",
      }),
    );
  }, [dispatch]);

  const createForm = useForm<OrderFormData>({
    resolver: zodResolver(orderSchema),

    defaultValues: {
      customerName: "",
      phone: "",
      tableId: "",
      waiterId: "",
      reservationId: "",

      items: [
        {
          menuItemId: "",
          quantity: 1,
        },
      ],
    },
  });

  const {
    register: registerCreate,
    control: createControl,
    handleSubmit: handleCreateSubmit,
    setValue,
    watch,
    formState: { errors: createErrors },
  } = createForm;

  const selectedReservationId = watch("reservationId");

  const selectedReservation = reservations.find(
    (reservation) => reservation.id === selectedReservationId,
  );

  const { fields, append, remove } = useFieldArray({
    control: createControl,
    name: "items",
  });

  const onCreateSubmit = async (data: OrderFormData) => {
    const result = await dispatch(
      createOrder({
        customerName: data.customerName,
        phone: data.phone,
        tableId: data.tableId,
        waiterId: data.waiterId,
        items: data.items,
        reservationId: data.reservationId || undefined,
      }),
    );

    if (createOrder.fulfilled.match(result)) {
      onCancel();
    }
  };

  const updateForm = useForm<UpdateOrderFormData>({
    resolver: zodResolver(updateOrderSchema),
    defaultValues: {
      orderStatus: order?.orderStatus,
    },
  });

  const {
    register: registerUpdate,
    handleSubmit: handleUpdateSubmit,
    formState: { errors: updateErrors },
  } = updateForm;

  const onUpdateSubmit = async (data: UpdateOrderFormData) => {
    if (!order) {
      return;
    }

    const result = await dispatch(
      updateOrder({
        id: order.id,
        orderStatus: data.orderStatus,
      }),
    );

    if (updateOrder.fulfilled.match(result)) {
      onCancel();
    }
  };

  if (mode === "edit") {
    return (
      <form
        className="order_form"
        onSubmit={handleUpdateSubmit(onUpdateSubmit)}
      >
        <div className="order_form_inputs">
          <OrderSelect
            label="Status"
            options={Object.values(OrderStatus)}
            {...registerUpdate("orderStatus")}
            error={updateErrors.orderStatus?.message}
          />
        </div>

        <div className="order_form_buttons">
          <button
            type="button"
            className="order_form_cancel"
            onClick={onCancel}
          >
            Cancel
          </button>

          <button type="submit" className="order_form_submit">
            Update Order
          </button>
        </div>
      </form>
    );
  }
  useEffect(() => {
    if (selectedReservation) {
      setValue("tableId", selectedReservation.restaurantTable.id, {
        shouldValidate: true,
      });

      setValue("customerName", selectedReservation.customerName);

      setValue("phone", selectedReservation.phone);
    } else {
      setValue("tableId", "");
    }
  }, [selectedReservation, setValue]);
  return (
    <form className="order_form" onSubmit={handleCreateSubmit(onCreateSubmit)}>
      <div className="order_form_inputs">
        <OrderInput
          label="Customer"
          placeholder="John Doe"
          {...registerCreate("customerName")}
          error={createErrors.customerName?.message}
        />

        <OrderInput
          label="Phone"
          placeholder="+380..."
          {...registerCreate("phone")}
          error={createErrors.phone?.message}
        />
        <OrderSelect
          label="Reservation"
          options={[
            ...reservations
              .filter(
                (reservation) => reservation.reservationStatus === "PENDING",
              )
              .map((reservation) => ({
                value: reservation.id,
                label: `${reservation.customerName} — Table #${reservation.restaurantTable.number}`,
              })),
          ]}
          {...registerCreate("reservationId")}
          error={createErrors.reservationId?.message}
        />

        <OrderSelect
          label="Table"
          disabled={!!selectedReservation}
          options={
            selectedReservation
              ? [
                  {
                    value: selectedReservation.restaurantTable.id,
                    label: `Table ${selectedReservation.restaurantTable.number}`,
                  },
                ]
              : [
                  ...tables
                    .filter(
                      (table) => table.restaurantStatusTable === "AVAILABLE",
                    )
                    .map((table) => ({
                      value: table.id,
                      label: `Table ${table.number}`,
                    })),
                ]
          }
          {...registerCreate("tableId")}
          error={createErrors.tableId?.message}
        />

        <OrderSelect
          label="Waiter"
          options={employees
            .filter(
              (employee) =>
                employee.role === "WAITER" && employee.status === "ACTIVE",
            )
            .map((employee) => ({
              value: employee.id,
              label: `${employee.firstName} ${employee.lastName}`,
            }))}
          {...registerCreate("waiterId")}
          error={createErrors.waiterId?.message}
        />
      </div>

      <div className="order_form_items">
        <h3>Order Items</h3>

        {fields.map((field, index) => (
          <div className="order_form_item" key={field.id}>
            <OrderSelect
              label="Menu item"
              options={dishes
                .filter((dish) => dish.status === "AVAILABLE")
                .map((dish) => ({
                  value: dish.id,
                  label: `${dish.name} — ${dish.price.toFixed(2)}`,
                }))}
              {...registerCreate(`items.${index}.menuItemId`)}
              error={createErrors.items?.[index]?.menuItemId?.message}
            />

            <OrderInput
              label="Quantity"
              type="number"
              min={1}
              step={1}
              {...registerCreate(`items.${index}.quantity`, {
                valueAsNumber: true,
              })}
              error={createErrors.items?.[index]?.quantity?.message}
            />

            {fields.length > 1 && (
              <button
                type="button"
                className="order_form_item_remove"
                onClick={() => remove(index)}
              >
                Remove
              </button>
            )}
          </div>
        ))}

        {typeof createErrors.items?.message === "string" && (
          <span className="order_form_error">{createErrors.items.message}</span>
        )}

        <button
          type="button"
          className="order_form_item_add"
          onClick={() =>
            append({
              menuItemId: "",
              quantity: 1,
            })
          }
        >
          + Add Menu Item
        </button>
      </div>

      <div className="order_form_buttons">
        <button type="button" className="order_form_cancel" onClick={onCancel}>
          Cancel
        </button>

        <button type="submit" className="order_form_submit">
          Save Order
        </button>
      </div>
    </form>
  );
};

export default OrderForm;
