import { useRef, useState } from "react";

import "./CategoryImageInput.scss";
import type { CategoryImageInputProps } from "../../interfaces/Category.interface";

const CategoryImageInput = ({
  onChange,
  defaultImage,
}: CategoryImageInputProps) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const [preview, setPreview] = useState(defaultImage ?? "");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    setPreview(URL.createObjectURL(file));

    onChange(file);
  };

  return (
    <div className="category_image">
      <label className="category_input_label">Category Image</label>

      <div
        className="category_image_box"
        onClick={() => inputRef.current?.click()}
      >
        {preview ? (
          <img
            src={preview}
            alt="Category Preview"
            className="category_image_preview"
          />
        ) : (
          <div className="category_image_placeholder">
            <span>🍽️</span>

            <p>Choose image</p>

            <small>PNG • JPG • WEBP</small>
          </div>
        )}

        <input
          ref={inputRef}
          type="file"
          hidden
          accept="image/png,image/jpeg,image/webp"
          onChange={handleChange}
        />
      </div>
    </div>
  );
};

export default CategoryImageInput;
