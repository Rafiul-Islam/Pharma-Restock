import React from "react";
import FormErrorMessage from "@/components/FormErrorMessage";
import { FieldError } from "react-hook-form";

interface Props {
    title: string;
    inputProps: React.InputHTMLAttributes<HTMLInputElement>;
    error?: FieldError;
    required?: boolean;
    className?: string;
}

const InputField = ({ title, inputProps, error, required, className = "" }: Props) => {
    return (
        <div className="form-control mb-3">
            <label className="label py-1">
                <span className="label-text">
                    {title} {required && <span className="text-error">*</span>}
                </span>
            </label>
            <input
                {...inputProps}
                className={`input input-bordered text-black focus:outline-none focus:border-primary py-1 rounded-xl ${error ? "input-error" : ""} ${className} ${inputProps.className || ""}`}
            />
            <FormErrorMessage error={error} />
        </div>
    );
};

export default InputField;
