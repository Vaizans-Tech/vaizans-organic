"use client";
import { RefreshCw } from "lucide-react";

export default function Loader({
  size = 48,
  text = "Loading...",
  className = "",
  textClassName = "",
}) {
  return (
    <div
      className={`min-h-screen flex items-center justify-center ${className}`}
    >
      <div className="text-center">
        <RefreshCw
          className="animate-spin mx-auto mb-4 text-green-600"
          size={size}
        />
        <p className={`text-gray-600 ${textClassName}`}>{text}</p>
      </div>
    </div>
  );
}
