'use client';

import React, { useState } from 'react';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import FormErrorMessage from '@/components/FormErrorMessage';
import {FieldError} from "react-hook-form";

interface Props {
    title: string;
    inputProps: React.InputHTMLAttributes<HTMLInputElement>;
    error?: FieldError;
    required?: boolean;
    className?: string;
}

const PasswordInput = ({ title, inputProps, error, required, className }: Props) => {
    const [showPassword, setShowPassword] = useState(false);
    const [isReadOnly, setIsReadOnly] = useState(true);

    const togglePasswordVisibility = () => {
        setShowPassword((prev) => !prev);
    };

    return (
        <div className="form-control mb-3">
            <label className="label py-1">
                <span className="label-text">
                  {title} {required && <span className="text-error">*</span>}
                </span>
            </label>
            <div className="relative">
                <input
                    {...inputProps}
                    type={showPassword ? 'text' : 'password'}
                    className={`input w-full input-bordered focus:outline-none focus:border-primary pt-1 rounded-xl ${error ? 'input-error' : ''} ${className}`}
                    readOnly={isReadOnly}
                    onFocus={() => setIsReadOnly(false)}
                />
                <button type="button" onClick={togglePasswordVisibility} className="absolute inset-y-0 right-0 px-3 flex items-center">
                    {showPassword ? <FaEyeSlash className="h-5 w-5 text-gray-500" /> : <FaEye className="h-5 w-5 text-gray-500" />}
                </button>
            </div>
            <FormErrorMessage error={error} />
        </div>
    );
};

export default PasswordInput;