"use client";

import React from "react";
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue,} from "@/components/ui/select";
import {cn} from "@/lib/utils";
import {getClientLocalizedMessage} from "@/utils/getClientLocalizedMessage";

export interface DropdownOption {
  value: string;
  label: string;
}

interface DropdownFieldProps {
  value: string;
  onChange: (value: string) => void;
  options: DropdownOption[];
  onBlur?: () => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  label?: string;
  required?: boolean;
  error?: { message?: string };
}

const DEFAULT_TITLE = getClientLocalizedMessage(
  "Select an option", "একটি বিকল্প নির্বাচন করুন"
);

export const DropdownField = ({
  value,
  onChange,
  onBlur,
  options,
  placeholder = DEFAULT_TITLE,
  disabled = false,
  className = "w-full",
  label,
  required = false,
  error,
}: DropdownFieldProps) => {
  return (
    <div className="form-control mb-3">
      {label && (
        <label className="label -mb-2">
          <span className="label-text">
            {label} {required && <span className="text-red-500 ml-1">*</span>}
          </span>
        </label>
      )}
      <Select value={value || undefined} onValueChange={onChange} disabled={disabled}>
        <SelectTrigger className={cn(className, "font-normal")} onBlur={onBlur}>
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem
              key={option.value}
              value={option.value}
              className="font-normal text-natural-600 hover:text-natural-600 focus:text-natural-600 data-[state=checked]:text-natural-600"
            >
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {error && (
        <p className="text-sm text-red-500 flex items-center gap-1">
          <span className="w-1 h-1 bg-red-500 rounded-xl"></span>
          {error.message}
        </p>
      )}
    </div>
  );
};