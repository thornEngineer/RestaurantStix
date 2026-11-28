import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { TableFormProps } from "../../interfaces/Table.interface";
import TableInput from "./TableInput";
import TableSelect from "./TableSelect";
import "./TableForm.scss";
import { tableSchema, type TableFormData } from "../../schemas/Table.schema";
import { useAppDispatch } from "../../store/store";
import {
  createTable,
  updateTable,
  uploadTableImage,
} from "../../store/tables/tableThunk";
import { TableLocation } from "../../store/tables/enums/TableLocation";
import { TableStatus } from "../../store/tables/enums/TableStatus";
import { useState } from "react";
import TableImageInput from "./TableImageInput";

const TableForm = ({ mode, onCancel, onSuccess, table }: TableFormProps) => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const dispatch = useAppDispatch();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TableFormData>({
    resolver: zodResolver(tableSchema),

    defaultValues: {
      number: mode === "edit" ? table?.number : undefined,

      capacity: mode === "edit" ? table?.capacity : undefined,

      location: mode === "edit" ? table?.location : TableLocation.MAIN_HALL,

      restaurantStatusTable:
        mode === "edit" ? table?.restaurantStatusTable : TableStatus.AVAILABLE,
    },
  });

  const onSubmit = async (data: TableFormData) => {
    if (mode === "create") {
      const result = await dispatch(
        createTable({
          number: data.number,
          capacity: data.capacity,
          location: data.location,
        }),
      );

      if (!createTable.fulfilled.match(result)) {
        return;
      }

      if (imageFile) {
        const imageResult = await dispatch(
          uploadTableImage({
            id: result.payload.id,
            file: imageFile,
          }),
        );

        if (!uploadTableImage.fulfilled.match(imageResult)) {
          return;
        }
      }
    }

    if (mode === "edit" && table) {
      const result = await dispatch(
        updateTable({
          id: table.id,
          number: data.number,
          capacity: data.capacity,
          location: data.location,
          restaurantStatusTable: data.restaurantStatusTable,
        }),
      );

      if (!updateTable.fulfilled.match(result)) {
        return;
      }

      if (imageFile) {
        const imageResult = await dispatch(
          uploadTableImage({
            id: table.id,
            file: imageFile,
          }),
        );

        if (!uploadTableImage.fulfilled.match(imageResult)) {
          return;
        }
      }
    }

    onSuccess();
    onCancel();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="table_form_fields">
        <TableInput
          label="Table Number"
          type="number"
          placeholder="Enter table number"
          min={1}
          max={100}
          {...register("number", {
            valueAsNumber: true,
          })}
          error={errors.number?.message}
        />

        <TableInput
          label="Capacity"
          type="number"
          min={1}
          max={20}
          placeholder="Enter table capacity"
          {...register("capacity", {
            valueAsNumber: true,
          })}
          error={errors.capacity?.message}
        />

        <TableSelect
          label="Location"
          options={Object.values(TableLocation)}
          {...register("location")}
          error={errors.location?.message}
        />

        <TableImageInput onChange={setImageFile} defaultImage={table?.image} />

        <TableSelect
          label="Status"
          options={Object.values(TableStatus)}
          {...register("restaurantStatusTable")}
          error={errors.restaurantStatusTable?.message}
        />
      </div>

      <div className="table_form_buttons">
        <button type="button" className="table_form_cancel" onClick={onCancel}>
          Cancel
        </button>

        <button type="submit" className="table_form_submit">
          {mode === "create" ? "Save Table" : "Update Table"}
        </button>
      </div>
    </form>
  );
};

export default TableForm;
