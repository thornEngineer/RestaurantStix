import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { menuSchema, type MenuFormData } from "../../schemas/Menu.schema";

import MenuInput from "./MenuInput";
import MenuSelect from "./MenuSelect";

import "./MenuForm.scss";
import { useAppDispatch, useAppSelector } from "../../store/store";
import {
  createDish,
  updateDish,
  uploadDishImage,
} from "../../store/menu/dishThunk";
import { useEffect, useState } from "react";
import MenuImageInput from "./MenuImageInput";
import type { MenuFormProps } from "../../interfaces/Menu.interface";
import { getAllCategories } from "../../store/categories/categoryThunk";

const MenuForm = ({ mode, onCancel, onSuccess, dish }: MenuFormProps) => {
  const [imageFile, setImageFile] = useState<File | null>(null);

  const dispatch = useAppDispatch();

  const categories = useAppSelector((state) => state.categories.allCategories);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<MenuFormData>({
    resolver: zodResolver(menuSchema),

    defaultValues: {
      name: mode === "edit" ? dish?.name : "",
      description: mode === "edit" ? (dish?.description ?? "") : "",
      categoryId: mode === "edit" ? dish?.categoryId : "",
      price: mode === "edit" ? dish?.price : undefined,
      status: mode === "edit" ? dish?.status : "AVAILABLE",
    },
  });

  const onSubmit = async (data: MenuFormData) => {
    if (mode === "create") {
      const result = await dispatch(createDish(data));

      if (!createDish.fulfilled.match(result)) {
        return;
      }

      if (imageFile) {
        const imageResult = await dispatch(
          uploadDishImage({
            id: result.payload.id,
            file: imageFile,
          }),
        );

        if (!uploadDishImage.fulfilled.match(imageResult)) {
          return;
        }
      }
    }

    if (mode === "edit" && dish) {
      const result = await dispatch(
        updateDish({
          id: dish.id,
          ...data,
        }),
      );

      if (!updateDish.fulfilled.match(result)) {
        return;
      }

      if (imageFile) {
        const imageResult = await dispatch(
          uploadDishImage({
            id: dish.id,
            file: imageFile,
          }),
        );

        if (!uploadDishImage.fulfilled.match(imageResult)) {
          return;
        }
      }
    }
    onSuccess();

    onCancel();
  };

  useEffect(() => {
    dispatch(getAllCategories());
  }, [dispatch]);

  return (
    <form className="menu_form" onSubmit={handleSubmit(onSubmit)}>
      <div className="menu_form_inputs">
        <MenuInput
          label="Dish Name"
          placeholder="Pepperoni Pizza"
          {...register("name")}
          error={errors.name?.message}
        />

        <MenuInput
          label="Description"
          placeholder="Grilled chicken with vegetables"
          {...register("description")}
          error={errors.description?.message}
        />

        <MenuSelect
          label="Category"
          options={categories.map((category) => ({
            value: category.id,
            label: category.name,
          }))}
          {...register("categoryId")}
          error={errors.categoryId?.message}
        />

        <MenuInput
          label="Price"
          type="number"
          step="0.01"
          placeholder="12.99"
          {...register("price", {
            valueAsNumber: true,
          })}
          error={errors.price?.message}
        />

        <MenuImageInput onChange={setImageFile} defaultImage={dish?.image} />

        <MenuSelect
          label="Status"
          options={["AVAILABLE", "UNAVAILABLE"]}
          {...register("status")}
          error={errors.status?.message}
        />
      </div>

      <div className="menu_form_buttons">
        <button type="button" className="menu_form_cancel" onClick={onCancel}>
          Cancel
        </button>

        <button type="submit" className="menu_form_submit">
          {mode === "create" ? "Save Dish" : "Update Dish"}
        </button>
      </div>
    </form>
  );
};

export default MenuForm;
