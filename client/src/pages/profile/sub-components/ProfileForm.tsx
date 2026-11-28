import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  editAccountSchema,
  editPersonalInfoSchema,
  editProfileSchema,
  type ProfileFormData,
} from "../../../schemas/profile.schema";

import "./ProfileForm.scss";

import ProfileInput from "./ProfileInput";
import ProfileAvatarInput from "./ProfileAvatarInput";

import { useAppDispatch, useAppSelector } from "../../../store/store";
import {
  updateCurrentUser,
  uploadAvatar,
} from "../../../store/users/userThunk";
import type { ProfileFormProps } from "../../../interfaces/MyProfile.interface";

const ProfileForm = ({ mode, onCancel }: ProfileFormProps) => {
  const dispatch = useAppDispatch();

  const user = useAppSelector((state) => state.users.user);

  const [avatarFile, setAvatarFile] = useState<File | null>(null);

  const schema =
    mode === "profile"
      ? editProfileSchema
      : mode === "personal"
        ? editPersonalInfoSchema
        : editAccountSchema;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProfileFormData>({
    resolver: zodResolver(schema) as never,

    defaultValues: {
      firstName: user?.firstName ?? "",
      lastName: user?.lastName ?? "",
      email: user?.email ?? "",
      phone: user?.phone ?? "",
      role: user?.role ?? "",
    },
  });

  const onSubmit = async (data: ProfileFormData) => {
    if (!user) return;

    const firstName = data.firstName ?? user.firstName;
    const lastName = data.lastName ?? user.lastName;

    if (avatarFile) {
      await dispatch(
        uploadAvatar({
          id: user.id,
          file: avatarFile,
        }),
      );
    }

    await dispatch(
      updateCurrentUser({
        id: user.id,

        firstName,
        lastName,

        phone: data.phone ?? user.phone ?? "",
      }),
    );

    onCancel();
  };

  return (
    <form className="profile_form" onSubmit={handleSubmit(onSubmit)}>
      <div className="profile_form_inputs">
        {mode === "profile" && (
          <>
            <ProfileInput
              label="First Name"
              placeholder="John"
              {...register("firstName")}
              error={errors.firstName?.message as string}
            />

            <ProfileInput
              label="Last Name"
              placeholder="Doe"
              {...register("lastName")}
              error={errors.lastName?.message as string}
            />

            <ProfileAvatarInput onChange={setAvatarFile} />
          </>
        )}

        {mode === "personal" && (
          <>
            <ProfileInput
              label="First Name"
              {...register("firstName")}
              error={errors.firstName?.message as string}
            />

            <ProfileInput
              label="Last Name"
              {...register("lastName")}
              error={errors.lastName?.message as string}
            />

            <ProfileInput
              label="Email"
              type="email"
              {...register("email")}
              error={errors.email?.message as string}
            />

            <ProfileInput
              label="Phone"
              {...register("phone")}
              error={errors.phone?.message as string}
            />

            <ProfileInput
              label="Role"
              {...register("role")}
              error={errors.role?.message as string}
            />
          </>
        )}

        {mode === "account" && (
          <>
            <ProfileInput
              label="Username"
              {...register("username")}
              error={errors.username?.message as string}
            />

            <ProfileInput
              label="Account ID"
              {...register("accountId")}
              error={errors.accountId?.message as string}
            />

            <ProfileInput
              label="Status"
              {...register("status")}
              error={errors.status?.message as string}
            />

            <ProfileInput
              label="Email Verified"
              {...register("emailVerified")}
              error={errors.emailVerified?.message as string}
            />

            <ProfileInput
              label="Created At"
              {...register("createdAt")}
              error={errors.createdAt?.message as string}
            />

            <ProfileInput
              label="Last Login"
              {...register("lastLogin")}
              error={errors.lastLogin?.message as string}
            />
          </>
        )}
      </div>

      <div className="profile_form_buttons">
        <button
          type="button"
          className="profile_form_cancel"
          onClick={onCancel}
        >
          Cancel
        </button>

        <button type="submit" className="profile_form_submit">
          Save Changes
        </button>
      </div>
    </form>
  );
};

export default ProfileForm;
