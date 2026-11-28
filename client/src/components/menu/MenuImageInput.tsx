import { useRef, useState } from "react";

import "./MenuImageInput.scss";
import type { MenuImageInputProps } from "../../interfaces/Menu.interface";

const MenuImageInput = ({ onChange, defaultImage }: MenuImageInputProps) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const [preview, setPreview] = useState(defaultImage ?? "");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    setPreview(URL.createObjectURL(file));
    onChange(file);
  };

  return (
    <div>
      <span>Dish Image</span>

      <div className="menu_image_box" onClick={() => inputRef.current?.click()}>
        {preview ? (
          <img
            src={preview}
            alt="Dish Preview"
            className="menu_image_preview"
          />
        ) : (
          <div className="menu_image_placeholder">
            <span>🍕</span>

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

export default MenuImageInput;
