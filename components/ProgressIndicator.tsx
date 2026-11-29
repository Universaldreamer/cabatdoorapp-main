'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Step {
    id: string;
    label: string;
    description?: string;
}

interface ProgressIndicatorProps {
    steps: Step[];
    currentStep: number;
    className?: string;
}

export const ProgressIndicator = ({ steps, currentStep, className }: ProgressIndicatorProps) => {
    return (
        <div className={cn("w-full", className)}>
            {/* Desktop Progress Bar */}
            <div className="hidden md:block">
                <div className="flex items-center justify-between">
                    {steps.map((step, index) => {
                        const isCompleted = index < currentStep;
                        const isCurrent = index === currentStep;
                        const isUpcoming = index > currentStep;

                        return (
                            <React.Fragment key={step.id}>
                                {/* Step Circle */}
                                <div className="flex flex-col items-center relative">
                                    <motion.div
                                        className={cn(
                                            "w-12 h-12 rounded-full flex items-center justify-center relative z-10",
                                            "border-2 transition-all duration-300",
                                            isCompleted && "bg-primary border-primary",
                                            isCurrent && "bg-primary/10 border-primary shadow-lg shadow-primary/30",
                                            isUpcoming && "bg-muted border-border"
                                        )}
                                        initial={{ scale: 0.8, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        transition={{ delay: index * 0.1 }}
                                    >
                                        {isCompleted ? (
                                            <motion.div
                                                initial={{ scale: 0 }}
                                                animate={{ scale: 1 }}
                                                transition={{ type: "spring", stiffness: 500, damping: 25 }}
                                            >
                                                <Check className="w-6 h-6 text-primary-foreground" />
                                            </motion.div>
                                        ) : (
                                            <motion.span
                                                className={cn(
                                                    "text-lg font-bold",
                                                    isCurrent && "text-primary",
                                                    isUpcoming && "text-muted-foreground"
                                                )}
                                                animate={isCurrent ? { scale: [1, 1.2, 1] } : {}}
                                                transition={{ duration: 1, repeat: Infinity }}
                                            >
                                                {index + 1}
                                            </motion.span>
                                        )}

                                        {/* Pulse Ring for Current Step */}
                                        {isCurrent && (
                                            <motion.div
                                                className="absolute inset-0 rounded-full border-2 border-primary"
                                                initial={{ scale: 1, opacity: 1 }}
                                                animate={{ scale: 1.5, opacity: 0 }}
                                                transition={{ duration: 1.5, repeat: Infinity }}
                                            />
                                        )}
                                    </motion.div>

                                    {/* Step Label */}
                                    <div className="mt-3 text-center">
                                        <p
                                            className={cn(
                                                "text-sm font-medium transition-colors",
                                                isCurrent && "text-primary",
                                                isCompleted && "text-foreground",
                                                isUpcoming && "text-muted-foreground"
                                            )}
                                        >
                                            {step.label}
                                        </p>
                                        {step.description && (
                                            <p className="text-xs text-muted-foreground mt-1">
                                                {step.description}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                {/* Connecting Line */}
                                {index < steps.length - 1 && (
                                    <div className="flex-1 h-0.5 bg-border relative mx-4 mt-[-1.875rem]">
                                        <motion.div
                                            className="h-full bg-primary"
                                            initial={{ width: "0%" }}
                                            animate={{ width: index < currentStep ? "100%" : "0%" }}
                                            transition={{ duration: 0.5, delay: index * 0.1 }}
                                        />
                                    </div>
                                )}
                            </React.Fragment>
                        );
                    })}
                </div>
            </div>

            {/* Mobile Progress Bar */}
            <div className="md:hidden">
                <div className="flex items-center gap-2 mb-4">
                    {steps.map((step, index) => {
                        const isCompleted = index < currentStep;
                        const isCurrent = index === currentStep;

                        return (
                            <React.Fragment key={step.id}>
                                <motion.div
                                    className={cn(
                                        "flex-1 h-2 rounded-full transition-all duration-300",
                                        isCompleted && "bg-primary",
                                        isCurrent && "bg-primary/50",
                                        !isCompleted && !isCurrent && "bg-muted"
                                    )}
                                    initial={{ scaleX: 0 }}
                                    animate={{ scaleX: 1 }}
                                    transition={{ delay: index * 0.1 }}
                                />
                            </React.Fragment>
                        );
                    })}
                </div>

                {/* Current Step Info */}
                <div className="text-center">
                    <p className="text-sm font-medium text-primary">
                        Step {currentStep + 1} of {steps.length}
                    </p>
                    <p className="text-lg font-bold mt-1">{steps[currentStep]?.label}</p>
                    {steps[currentStep]?.description && (
                        <p className="text-sm text-muted-foreground mt-1">
                            {steps[currentStep].description}
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};
