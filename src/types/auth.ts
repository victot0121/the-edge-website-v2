export interface InputFieldProps {
  id: string;
  label: string;
  type?: "text" | "email" | "password" | "tel";
  name: string;
  value: string;
  placeholder?: string;
  error?: string;
  disabled?: boolean;
  required?: boolean;
  onChange: (
    event: React.ChangeEvent<HTMLInputElement>
  ) => void;
}