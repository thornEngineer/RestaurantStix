import type { InputHTMLAttributes, ReactNode } from "react";
import type { User } from "./User.interface";

// EditAccount

export interface EditAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// EditPersonalInfo

export interface EditPersonalInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// EditProfile

export interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// ProfileItem

export interface ProfileItemProps {
  icon: ReactNode;
  title: string;
  onClick?: () => void;
}

// ProfileAvatarInput

export interface ProfileAvatarInputProps {
  onChange: (file: File | null) => void;
}

// ProfileForm

export interface ProfileFormProps {
  mode: "profile" | "personal" | "account";
  onCancel: () => void;
}

export interface ProfileInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

// AccountInformation

export interface AccountInformationProps {
  user: User;
  onEdit: () => void;
}

// PersonalInformation

export interface PersonalInformationProps {
  user: User;
  onEdit: () => void;
}

// ProfileCard

export interface ProfileCardProps {
  user: User;
  onEdit: () => void;
}
