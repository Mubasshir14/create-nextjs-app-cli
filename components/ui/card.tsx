import React from "react";
import { cn } from "../../lib/utils";

export const Card = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={cn(
        "rounded-xl shadow p-4 bg-white dark:bg-gray-800",
        className
      )}
    >
      {children}
    </div>
  );
};
