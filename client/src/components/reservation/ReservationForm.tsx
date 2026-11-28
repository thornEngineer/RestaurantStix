import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import type { ReservationFormProps } from "../../interfaces/Reservation.interface";

import {
  reservationSchema,
  type ReservationFormData,
} from "../../schemas/Reservation.schema";

import "./ReservationForm.scss";

import ReservationSelect from "./ReservationSelect";
import ReservationInput from "./ReservationInput";

import { ReservationStatus } from "../../store/reservations/enum/ReservationStatus";

import { useAppDispatch, useAppSelector } from "../../store/store";

import {
  createReservation,
  updateReservation,
} from "../../store/reservations/reservationThunk";
import { useEffect } from "react";
import { getAllTables } from "../../store/tables/tableThunk";

const ReservationForm = ({
  mode,
  onCancel,
  reservation,
}: ReservationFormProps) => {
  const dispatch = useAppDispatch();

  const tables = useAppSelector((state) => state.tables.allTables);

  useEffect(() => {
    if (mode === "create") {
      dispatch(getAllTables());
    }
  }, [dispatch, mode]);

  const today = new Date().toISOString().split("T")[0];
  const currentTime = new Date().toTimeString().slice(0, 5);

  const reservationDate = reservation
    ? new Date(reservation.reservationDate)
    : null;

  const defaultDate = reservationDate
    ? reservationDate.toISOString().split("T")[0]
    : "";

  const defaultTime = reservationDate
    ? reservationDate.toTimeString().slice(0, 5)
    : "";

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ReservationFormData>({
    resolver: zodResolver(reservationSchema),

    defaultValues: {
      customerName: mode === "edit" ? reservation?.customerName : "",
      phone: mode === "edit" ? reservation?.phone : "",
      guests: mode === "edit" ? reservation?.guests : undefined,

      tableId: mode === "edit" ? reservation?.restaurantTable.id : "",

      date: mode === "edit" ? defaultDate : "",
      time: mode === "edit" ? defaultTime : "",

      status:
        mode === "edit"
          ? reservation?.reservationStatus
          : ReservationStatus.PENDING,
    },
  });

  const tableOptions = tables
    .filter(
      (table) =>
        table.restaurantStatusTable === "AVAILABLE" ||
        table.id === reservation?.restaurantTable.id,
    )
    .map((table) => ({
      label: `Table #${table.number}`,
      value: table.id,
    }));

  const statusOptions = [
    {
      label: "PENDING",
      value: ReservationStatus.PENDING,
    },
    {
      label: "CONFIRMED",
      value: ReservationStatus.CONFIRMED,
    },
    {
      label: "COMPLETED",
      value: ReservationStatus.COMPLETED,
    },
    {
      label: "CANCELLED",
      value: ReservationStatus.CANCELLED,
    },
  ];

  const onSubmit = async (data: ReservationFormData) => {
    if (mode === "edit") {
      if (!reservation) {
        return;
      }

      const result = await dispatch(
        updateReservation({
          id: reservation.id,
          reservationStatus: data.status,
        }),
      );

      if (updateReservation.fulfilled.match(result)) {
        onCancel();
      }

      return;
    }

    const result = await dispatch(
      createReservation({
        customerName: data.customerName,
        phone: data.phone,
        guests: data.guests,
        tableId: data.tableId,
        date: data.date,
        time: data.time,
      }),
    );

    if (createReservation.fulfilled.match(result)) {
      onCancel();
    }
  };

  if (mode === "edit") {
    return (
      <form className="reservation_form" onSubmit={handleSubmit(onSubmit)}>
        <div className="reservation_form_inputs">
          <ReservationSelect
            label="Status"
            options={statusOptions}
            {...register("status")}
            error={errors.status?.message}
          />
        </div>

        <div className="reservation_form_buttons">
          <button
            type="button"
            className="reservation_form_cancel"
            onClick={onCancel}
          >
            Cancel
          </button>

          <button type="submit" className="reservation_form_submit">
            Update Reservation
          </button>
        </div>
      </form>
    );
  }

  return (
    <form className="reservation_form" onSubmit={handleSubmit(onSubmit)}>
      <div className="reservation_form_inputs">
        <ReservationInput
          label="Customer Name"
          placeholder="John Doe"
          {...register("customerName")}
          error={errors.customerName?.message}
        />

        <ReservationInput
          label="Phone"
          placeholder="+380..."
          {...register("phone")}
          error={errors.phone?.message}
        />

        <ReservationInput
          label="Guests"
          type="number"
          placeholder="2"
          min={1}
          max={20}
          {...register("guests", {
            valueAsNumber: true,
          })}
          error={errors.guests?.message}
        />

        <ReservationSelect
          label="Table"
          placeholder="Select a table"
          options={tableOptions}
          {...register("tableId")}
          error={errors.tableId?.message}
        />

        <ReservationInput
          label="Date"
          type="date"
          min={today}
          {...register("date")}
          error={errors.date?.message}
        />

        <ReservationInput
          label="Time"
          type="time"
          min={watch("date") === today ? currentTime : undefined}
          {...register("time")}
          error={errors.time?.message}
        />
      </div>

      <div className="reservation_form_buttons">
        <button
          type="button"
          className="reservation_form_cancel"
          onClick={onCancel}
        >
          Cancel
        </button>

        <button type="submit" className="reservation_form_submit">
          Save Reservation
        </button>
      </div>
    </form>
  );
};

export default ReservationForm;
