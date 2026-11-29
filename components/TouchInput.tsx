'use client';

import React, { useState, forwardRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TouchInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
    icon?: React.ReactElement<LucideIcon>;
    error?: string;
    helperText?: string;
    onValueChange?: (value: string) => void;
}

export const TouchInput = forwardRef<HTMLInputElement, TouchInputProps>(
    ({ label, icon, error, helperText, className, onValueChange, ...props }, ref) => {
        const [isFocused, setIsFocused] = useState(false);
        const [hasValue, setHasValue] = useState(!!props.value || !!props.defaultValue);

        const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
            setHasValue(!!e.target.value);
            onValueChange?.(e.target.value);
            props.onChange?.(e);
        };

        return (
            <div className="relative w-full">
                {/* Input Container */}
                <motion.div
                    className={cn(
                        "relative flex items-center gap-3 rounded-lg border-2 transition-all duration-200",
                        "bg-background px-4 py-3 min-h-[3.5rem]",
                        isFocused
                            ? "border-primary shadow-lg shadow-primary/20"
                            : error
                                ? "border-destructive"
                                : "border-border hover:border-primary/50",
                        className
                    )}
                    animate={isFocused ? { scale: 1.01 } : { scale: 1 }}
                    transition={{ duration: 0.2 }}
                >
                    {/* Icon */}
                    {icon && (
                        <motion.div
                            className={cn(
                                "transition-colors duration-200",
                                isFocused ? "text-primary" : "text-muted-foreground"
                            )}
                            animate={isFocused ? { scale: 1.1 } : { scale: 1 }}
                            transition={{ duration: 0.2 }}
                        >
                            {React.cloneElement(icon, { size: 20 } as any)}
                        </motion.div>
                    )}

                    {/* Input Field */}
                    <div className="flex-1 relative">
                        <input
                            ref={ref}
                            {...props}
                            onChange={handleChange}
                            onFocus={(e) => {
                                setIsFocused(true);
                                props.onFocus?.(e);
                            }}
                            onBlur={(e) => {
                                setIsFocused(false);
                                props.onBlur?.(e);
                            }}
                            className={cn(
                                "w-full bg-transparent outline-none text-base",
                                "placeholder-transparent peer",
                                "pt-4 pb-0"
                            )}
                            placeholder={label}
                        />

                        {/* Floating Label */}
                        <motion.label
                            className={cn(
                                "absolute left-0 transition-all duration-200 pointer-events-none",
                                "text-sm font-medium",
                                isFocused || hasValue
                                    ? "top-0 text-xs"
                                    : "top-1/2 -translate-y-1/2 text-base",
                                isFocused
                                    ? "text-primary"
                                    : error
                                        ? "text-destructive"
                                        : "text-muted-foreground"
                            )}
                            animate={{
                                y: isFocused || hasValue ? -8 : 0,
                                scale: isFocused || hasValue ? 0.85 : 1,
                            }}
                            transition={{ duration: 0.2 }}
                        >
                            {label}
                        </motion.label>
                    </div>
                </motion.div>

                {/* Helper Text or Error */}
                <AnimatePresence mode="wait">
                    {(error || helperText) && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                            className="mt-1.5 px-1"
                        >
                            {error ? (
                                <motion.p
                                    className="text-sm text-destructive flex items-center gap-1"
                                    initial={{ x: -5 }}
                                    animate={{ x: [0, -5, 5, -5, 5, 0] }}
                                    transition={{ duration: 0.4 }}
                                >
                                    <span className="text-xs">⚠️</span>
                                    {error}
                                </motion.p>
                            ) : (
                                <p className="text-sm text-muted-foreground">{helperText}</p>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        );
    }
);

TouchInput.displayName = 'TouchInput';
