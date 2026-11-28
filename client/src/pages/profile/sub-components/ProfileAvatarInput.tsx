import { useRef, useState } from "react";
import "./ProfileAvatarInput.scss";
import type { ProfileAvatarInputProps } from "../../../interfaces/MyProfile.interface";

const ProfileAvatarInput = ({ onChange }: ProfileAvatarInputProps) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const [preview, setPreview] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    onChange(file);

    const reader = new FileReader();

    reader.onload = () => {
      setPreview(reader.result as string);
    };

    reader.readAsDataURL(file);
  };

  return (
    <div className="profile_avatar">
      <label className="profile_input_label">Avatar</label>

      <div
        className="profile_avatar_box"
        onClick={() => inputRef.current?.click()}
      >
        {preview ? (
          <img
            src={preview}
            className="profile_avatar_preview"
            alt="Avatar Preview"
          />
        ) : (
          <div className="profile_avatar_placeholder">
            <span>📷</span>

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

export default ProfileAvatarInput;
