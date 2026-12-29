"use client";

import React, { useRef, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import FormErrorMessage from "@/components/FormErrorMessage";

const otpSchema = z.object({
    otp1: z.string().length(1, "Enter a digit").refine((val) => /^\d$/.test(val), "Must be a digit"),
    otp2: z.string().length(1, "Enter a digit").refine((val) => /^\d$/.test(val), "Must be a digit"),
    otp3: z.string().length(1, "Enter a digit").refine((val) => /^\d$/.test(val), "Must be a digit"),
    otp4: z.string().length(1, "Enter a digit").refine((val) => /^\d$/.test(val), "Must be a digit"),
});

type OtpSchemaType = z.infer<typeof otpSchema>;

interface OTPInputFieldProps {
    onComplete: (otp: string) => void;
    className?: string;
}

const OTPInputField = ({ onComplete, className }: OTPInputFieldProps) => {
    const { control, watch, formState: { errors } } = useForm<OtpSchemaType>({
        resolver: zodResolver(otpSchema),
        defaultValues: {
            otp1: "",
            otp2: "",
            otp3: "",
            otp4: "",
        },
    });

    const inputRefs = {
        otp1: useRef<HTMLInputElement>(null),
        otp2: useRef<HTMLInputElement>(null),
        otp3: useRef<HTMLInputElement>(null),
        otp4: useRef<HTMLInputElement>(null),
    };

    // Focus the first input field (otp1) when the component mounts
    useEffect(() => {
        inputRefs.otp1.current?.focus();
    }, [inputRefs.otp1]); // Empty dependency array ensures it runs only once when the component mounts

    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>, fieldName: keyof OtpSchemaType) => {
        const value = event.target.value;
        if (value.length === 1 && /^\d$/.test(value)) {
            if (fieldName === "otp1" && inputRefs.otp2.current) {
                inputRefs.otp2.current.focus();
            } else if (fieldName === "otp2" && inputRefs.otp3.current) {
                inputRefs.otp3.current.focus();
            } else if (fieldName === "otp3" && inputRefs.otp4.current) {
                inputRefs.otp4.current.focus();
            }
        }
    };

    const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>, fieldName: keyof OtpSchemaType) => {
        if (event.key === "Backspace" && event.currentTarget.value === "") {
            if (fieldName === "otp2" && inputRefs.otp1.current) {
                inputRefs.otp1.current.focus();
            } else if (fieldName === "otp3" && inputRefs.otp2.current) {
                inputRefs.otp2.current.focus();
            } else if (fieldName === "otp4" && inputRefs.otp3.current) {
                inputRefs.otp3.current.focus();
            }
        }
    };

    const otpValues = watch();

    useEffect(() => {
        if (
            otpValues.otp1 &&
            otpValues.otp2 &&
            otpValues.otp3 &&
            otpValues.otp4 &&
            !Object.keys(errors).length
        ) {
            const otp = `${otpValues.otp1}${otpValues.otp2}${otpValues.otp3}${otpValues.otp4}`;
            onComplete(otp);
        }
    }, [otpValues, errors, onComplete]);

    return (
        <div className={`w-full flex justify-center gap-2 ${className}`}>
            {Object.keys(inputRefs).map((key) => (
                <div key={key} className="form-control">
                    <Controller
                        name={key as keyof OtpSchemaType}
                        control={control}
                        render={({ field }) => (
                            <>
                                <input
                                    {...field}
                                    ref={inputRefs[key as keyof typeof inputRefs]}
                                    type="text"
                                    maxLength={1}
                                    value={field.value || ""} // Ensure value is controlled
                                    className={`input input-bordered text-xl w-14 h-14 text-center focus:outline-none focus:border-primary ${errors[key as keyof OtpSchemaType] ? "input-error" : ""}`}
                                    onChange={(e) => {
                                        field.onChange(e);
                                        handleInputChange(e, key as keyof OtpSchemaType);
                                    }}
                                    onKeyDown={(e) => handleKeyDown(e, key as keyof OtpSchemaType)}
                                />
                                <FormErrorMessage error={errors[key as keyof OtpSchemaType]} />
                            </>
                        )}
                    />
                </div>
            ))}
        </div>
    );
};

export default OTPInputField;
