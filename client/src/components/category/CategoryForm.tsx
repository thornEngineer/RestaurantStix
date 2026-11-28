import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import "./CategoryForm.scss";

import CategoryInput from "./CategoryInput";

import {
  categorySchema,
  type CategoryFormData,
} from "../../schemas/Category.schema";
import { useAppDispatch } from "../../store/store";
import {
  createCategory,
  updateCategory,
  uploadCategoryImage,
} from "../../store/categories/categoryThunk";
import { useState } from "react";
import CategoryImageInput from "./CategoryImageInput";
import type { CategoryFormProps } from "../../interfaces/Category.interface";

const CategoryForm = ({
  mode,
  onCancel,
  category,
  onSuccess,
}: CategoryFormProps) => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const dispatch = useAppDispatch();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CategoryFormData>({
    resolver: zodResolver(categorySchema),

    defaultValues: {
      name: mode === "edit" ? category?.name : "",
      description: mode === "edit" ? (category?.description ?? "") : "",
    },
  });

  const onSubmit = async (data: CategoryFormData) => {
    if (mode === "create") {
      const result = await dispatch(createCategory(data));

      if (!createCategory.fulfilled.match(result)) {
        return;
      }

      if (imageFile) {
        const imageResult = await dispatch(
          uploadCategoryImage({
            id: result.payload.id,
            file: imageFile,
          }),
        );

        if (!uploadCategoryImage.fulfilled.match(imageResult)) {
          return;
        }
      }

      onSuccess();
      onCancel();
      return;
    }

    if (mode === "edit" && category) {
      const result = await dispatch(
        updateCategory({
          id: category.id,
          ...data,
        }),
      );

      if (!updateCategory.fulfilled.match(result)) {
        return;
      }

      if (imageFile) {
        const imageResult = await dispatch(
          uploadCategoryImage({
            id: category.id,
            file: imageFile,
          }),
        );

        if (!uploadCategoryImage.fulfilled.match(imageResult)) {
          return;
        }
      }

      onSuccess();
      onCancel();
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="category_form">
      <div className="category_form_inputs">
        <CategoryInput
          label="Category Name"
          placeholder="Pizza"
          {...register("name")}
          error={errors.name?.message}
        />

        <CategoryInput
          label="Description"
          placeholder="Fresh Italian pizzas"
          {...register("description")}
          error={errors.description?.message}
        />

        <CategoryImageInput
          onChange={setImageFile}
          defaultImage={category?.image ?? undefined}
        />
      </div>

      <div className="category_form_buttons">
        <button
          type="button"
          className="category_form_cancel"
          onClick={onCancel}
        >
          Cancel
        </button>

        <button type="submit" className="category_form_submit">
          {mode === "create" ? "Save Category" : "Update Category"}
        </button>
      </div>
    </form>
  );
};

export default CategoryForm;
