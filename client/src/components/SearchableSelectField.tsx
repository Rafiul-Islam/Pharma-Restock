"use client";

import React, { useState } from "react";
import { Check, ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { getClientLocalizedMessage } from "@/utils/getClientLocalizedMessage";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

export interface SearchableSelectOption {
  value: string;
  label: string;
}

interface SearchableSelectFieldProps {
  value: string;
  onChange: (value: string) => void;
  options: SearchableSelectOption[];
  onBlur?: () => void;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  disabled?: boolean;
  className?: string;
  label?: string;
  required?: boolean;
  error?: { message?: string };
}

const DEFAULT_TITLE = getClientLocalizedMessage(
  "Select an option", "একটি বিকল্প নির্বাচন করুন"
);

const SearchableSelectField = ({
  value,
  onChange,
  onBlur,
  options,
  placeholder = DEFAULT_TITLE,
  searchPlaceholder = "Search...",
  emptyText = "No results found.",
  disabled = false,
  className = "w-full",
  label,
  required = false,
  error,
}: SearchableSelectFieldProps) => {
  const [open, setOpen] = useState(false);
  const selectedOption = options.find((option) => option.value === value);

  return (
    <div className="form-control mb-3">
      {label && (
        <label className="label -mb-2">
          <span className="label-text">
            {label} {required && <span className="text-red-500 ml-1">*</span>}
          </span>
        </label>
      )}
      <Popover
        open={open}
        onOpenChange={(nextOpen) => {
          setOpen(nextOpen);
          if (!nextOpen) onBlur?.();
        }}
      >
        <PopoverTrigger asChild>
          <Button
            type="button"
            variant="outline"
            role="combobox"
            aria-expanded={open}
            disabled={disabled}
            className={cn(
              "flex h-11 items-center justify-between rounded-xl border border-natural-300 bg-white px-4 py-3 font-normal text-natural-600 hover:bg-white",
              !selectedOption && "text-muted-foreground",
              className
            )}
          >
            <span className="truncate">{selectedOption ? selectedOption.label : placeholder}</span>
            <ChevronsUpDown className="h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
          <Command>
            <CommandInput placeholder={searchPlaceholder} />
            <CommandList>
              <CommandEmpty>{emptyText}</CommandEmpty>
              <CommandGroup>
                {options.map((option) => (
                  <CommandItem
                    key={option.value}
                    value={option.label}
                    onSelect={() => {
                      onChange(option.value);
                      setOpen(false);
                    }}
                  >
                    <Check
                      className={cn(
                        "mr-2 h-4 w-4",
                        value === option.value ? "opacity-100" : "opacity-0"
                      )}
                    />
                    {option.label}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
      {error && (
        <p className="text-sm text-red-500 flex items-center gap-1">
          <span className="w-1 h-1 bg-red-500 rounded-xl"></span>
          {error.message}
        </p>
      )}
    </div>
  );
};

export default SearchableSelectField;
