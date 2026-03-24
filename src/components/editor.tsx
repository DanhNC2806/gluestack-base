import React from 'react';
import TextArea from './textArea';
import { type Control } from 'react-hook-form';

type EditorProps = {
  control: Control<any>;
  name: string;
  label?: string;
  placeholder?: string;
};

export default function Editor({ control, name, label, placeholder }: EditorProps) {
  return <TextArea control={control} name={name} label={label} placeholder={placeholder} />;
}

