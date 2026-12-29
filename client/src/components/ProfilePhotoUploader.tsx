"use client";

import React, {useState, useRef, useEffect} from "react";
import {Upload, X, ImageIcon, PencilIcon} from "lucide-react";

interface ProfilePhotoUploaderProps {
  title: string;
  required?: boolean;
  value?: string | null;
  onChange: (file: File | null) => void;
  error?: { message?: string };
  className?: string;
  accept?: string;
  previewSize?: "sm" | "md" | "lg";
}

const ProfilePhotoUploader = ({
                                title,
                                required = false,
                                value,
                                onChange,
                                error,
                                className = "",
                                accept = "image/*",
                                previewSize = "md",
                              }: ProfilePhotoUploaderProps) => {
  const [preview, setPreview] = useState<string | null>(value || null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setPreview(value || null);
  }, [value]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onChange(file);
      setPreview(URL.createObjectURL(file));
    } else {
      onChange(null);
      setPreview(value || null);
    }
  };

  const handleRemoveProfilePhoto = () => {
    onChange(null);
    setPreview(null);
    // Reset the file input
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const sizeClasses = {
    sm: "h-20 w-20",
    md: "h-32 w-32",
    lg: "h-40 w-40",
  };

  return (
    <div className={`flex flex-col gap-2 ${className} mb-7`}>
      {title && (
        <label className="block text-sm text-gray-700">
          {title} {required && <span className="text-red-500 ml-0.5">*</span>}
        </label>
      )}

      <div className="flex flex-col items-start gap-2">
        <input
          ref={fileInputRef}
          type="file"
          accept={accept}
          onChange={handleFileChange}
          className="hidden"
        />

        {preview && (
          <div className="relative inline-block group">
            {/* Image Frame */}
            <div className="overflow-hidden border-2 border-gray-200 rounded-full shadow-sm bg-gray-50">
              <img
                src={preview}
                alt="Preview"
                width={previewSize === "sm" ? 80 : previewSize === "md" ? 128 : 160}
                height={previewSize === "sm" ? 80 : previewSize === "md" ? 128 : 160}
                className={`${sizeClasses[previewSize]} object-cover`}
              />
            </div>

            {/* Floating Action Button (Perfectly anchored to the bottom right of the circle) */}
            <button
              type="button"
              title="Change Profile Photo"
              onClick={() => fileInputRef.current?.click()}
              className="absolute bottom-0 right-0 h-8 w-8 bg-white border border-gray-200 rounded-full flex items-center justify-center shadow-md hover:bg-gray-50 hover:scale-105 active:scale-95 transition-all cursor-pointer focus:outline-none"
            >
              <PencilIcon className="h-4 w-4 text-gray-600"/>
            </button>
          </div>
        )}

        {error && (
          <p className="text-xs text-red-500 flex items-center gap-1.5 mt-1 animate-fadeIn">
            <span className="w-1 h-1 bg-red-500 rounded-full shrink-0"></span>
            {error.message}
          </p>
        )}
      </div>
    </div>
  );
};

export default ProfilePhotoUploader;
