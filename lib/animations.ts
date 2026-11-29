import { Variants } from 'framer-motion';

// ============================================
// FADE ANIMATIONS
// ============================================

export const fadeIn: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { duration: 0.5 }
    }
};

export const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5 }
    }
};

export const fadeInDown: Variants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5 }
    }
};

// ============================================
// SCALE ANIMATIONS
// ============================================

export const scaleIn: Variants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: { duration: 0.3 }
    }
};

export const scaleInBounce: Variants = {
    hidden: { opacity: 0, scale: 0.3 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: {
            duration: 0.6,
            type: "spring",
            bounce: 0.5
        }
    }
};

// ============================================
// SLIDE ANIMATIONS
// ============================================

export const slideInLeft: Variants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.5 }
    }
};

export const slideInRight: Variants = {
    hidden: { opacity: 0, x: 50 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.5 }
    }
};

export const slideInBottom: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5 }
    }
};

export const slideInTop: Variants = {
    hidden: { opacity: 0, y: -50 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5 }
    }
};

// ============================================
// STAGGER ANIMATIONS
// ============================================

export const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.2
        }
    }
};

export const staggerItem: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5 }
    }
};

// ============================================
// HOVER & TAP ANIMATIONS
// ============================================

export const buttonHover = {
    scale: 1.05,
    transition: { duration: 0.2 }
};

export const buttonTap = {
    scale: 0.95
};

export const cardHover = {
    y: -8,
    boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
    transition: { duration: 0.3 }
};

export const iconHover = {
    rotate: 360,
    transition: { duration: 0.6 }
};

// ============================================
// CONTINUOUS ANIMATIONS
// ============================================

export const floating: Variants = {
    animate: {
        y: [0, -10, 0],
        transition: {
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
        }
    }
};

export const pulse: Variants = {
    animate: {
        scale: [1, 1.05, 1],
        transition: {
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
        }
    }
};

export const shimmer: Variants = {
    animate: {
        backgroundPosition: ["0% 0%", "100% 0%"],
        transition: {
            duration: 3,
            repeat: Infinity,
            ease: "linear"
        }
    }
};

// ============================================
// SPECIAL EFFECTS
// ============================================

export const rotateIn: Variants = {
    hidden: { opacity: 0, rotate: -180 },
    visible: {
        opacity: 1,
        rotate: 0,
        transition: { duration: 0.6 }
    }
};

export const flipIn: Variants = {
    hidden: { opacity: 0, rotateY: 90 },
    visible: {
        opacity: 1,
        rotateY: 0,
        transition: { duration: 0.6 }
    }
};

export const bounceIn: Variants = {
    hidden: { opacity: 0, scale: 0.3 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: {
            type: "spring",
            stiffness: 260,
            damping: 20
        }
    }
};

// ============================================
// LAYOUT ANIMATIONS
// ============================================

export const expandCollapse: Variants = {
    collapsed: { height: 0, opacity: 0 },
    expanded: {
        height: "auto",
        opacity: 1,
        transition: { duration: 0.3 }
    }
};

export const slideExpand: Variants = {
    collapsed: { width: 0, opacity: 0 },
    expanded: {
        width: "auto",
        opacity: 1,
        transition: { duration: 0.3 }
    }
};

// ============================================
// NAVIGATION ANIMATIONS
// ============================================

export const navLinkHover = {
    scale: 1.05,
    transition: { duration: 0.2 }
};

export const mobileMenuSlide: Variants = {
    hidden: {
        height: 0,
        opacity: 0,
        transition: { duration: 0.3 }
    },
    visible: {
        height: "auto",
        opacity: 1,
        transition: {
            duration: 0.3,
            when: "beforeChildren",
            staggerChildren: 0.1
        }
    }
};

export const mobileMenuItem: Variants = {
    hidden: { x: -20, opacity: 0 },
    visible: {
        x: 0,
        opacity: 1,
        transition: { duration: 0.3 }
    }
};

// ============================================
// FORM ANIMATIONS
// ============================================

export const inputFocus = {
    scale: 1.02,
    borderColor: "var(--primary)",
    transition: { duration: 0.2 }
};

export const errorShake: Variants = {
    shake: {
        x: [0, -10, 10, -10, 10, 0],
        transition: { duration: 0.5 }
    }
};

export const successBounce: Variants = {
    bounce: {
        scale: [1, 1.2, 1],
        transition: { duration: 0.6 }
    }
};

// ============================================
// LOADING ANIMATIONS
// ============================================

export const spinner: Variants = {
    animate: {
        rotate: 360,
        transition: {
            duration: 1,
            repeat: Infinity,
            ease: "linear"
        }
    }
};

export const dots: Variants = {
    animate: {
        scale: [1, 1.2, 1],
        opacity: [1, 0.5, 1],
        transition: {
            duration: 1,
            repeat: Infinity,
            ease: "easeInOut"
        }
    }
};

// ============================================
// PAGE TRANSITIONS
// ============================================

export const pageTransition: Variants = {
    initial: { opacity: 0, y: 20 },
    animate: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5 }
    },
    exit: {
        opacity: 0,
        y: -20,
        transition: { duration: 0.3 }
    }
};

export const modalTransition: Variants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: { duration: 0.3 }
    },
    exit: {
        opacity: 0,
        scale: 0.9,
        transition: { duration: 0.2 }
    }
};
