import type { ChangeEvent } from "react";

export interface TextInputProps {
  name: string;
  value: string;
  type?: React.HTMLInputTypeAttribute | undefined;
  placeholder: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
}
