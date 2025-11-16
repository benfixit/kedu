import type React from "react";
import type { ReactNode } from "react";
import clsx from "clsx";
import styles from "./Button.module.css";

export type ButtonProps = {
    variant: "primary" | "secondary"
    /** Button contents */
    label: ReactNode,
    onClick?: () => void
    /** How large should the button be? */
    size?: 'small' | 'medium' | 'large';
    className?: string,
}

//@ts-ignore
export const Button: React.FC<ButtonProps> = (props) => {
    const { label, className } = props;

    return (
        <button 
            className={clsx(styles.button, className)}
            type="button"
        >
            {label}
        </button>
    );
}