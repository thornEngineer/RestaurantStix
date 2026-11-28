import { useRef, useState } from "react";
import "./TableImageInput.scss";
import type { TableImageInputProps } from "../../interfaces/Table.interface";

const TableImageInput = ({ onChange, defaultImage }: TableImageInputProps) => {
  const inputRef = useRef<HTMLInputElement | null>(null);

  const [preview, setPreview] = useState(defaultImage ?? "");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    setPreview(URL.createObjectURL(file));
    onChange(file);
  };

  return (
    <div className="table_image_field">
      <label>Table Image</label>

      <div
        className="table_image_box"
        onClick={() => inputRef.current?.click()}
      >
        {preview ? (
          <img
            src={preview}
            alt="Table Preview"
            className="table_image_preview"
          />
        ) : (
          <div className="table_image_placeholder">
            <span>🪑</span>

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

export default TableImageInput;
