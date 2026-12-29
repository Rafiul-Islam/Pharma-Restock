import React from "react";
import FormErrorMessage from "@/components/FormErrorMessage";
import {FieldError} from "react-hook-form";

interface Props {
  title: string;
  textareaProps: React.TextareaHTMLAttributes<HTMLTextAreaElement>;
  error?: FieldError;
  required?: boolean;
  className?: string;
}

const TextareaField = ({title, textareaProps, error, required, className = ""}: Props) => {
  return (
    <div className="form-control mb-3">
      <label className="label py-1">
        <span className="label-text">
          {title} {required && <span className="text-error">*</span>}
        </span>
      </label>
      <textarea
        {...textareaProps}
        className={`textarea text-black textarea-bordered w-full transition-all duration-200 outline-none focus:outline-none focus-visible:outline-none focus:ring-0 focus-visible:ring-0 focus:border-primary focus-visible:border-primary focus:shadow-none focus-visible:shadow-none resize-none ${
          error ? "textarea-error" : ""
        } ${className} ${textareaProps.className || ""}`}
      />
      <FormErrorMessage error={error}/>
    </div>
  );
};

export default TextareaField;
