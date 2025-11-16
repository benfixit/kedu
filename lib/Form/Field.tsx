import type React from "react"

export type FieldProps = {
    type: "email" | "number" | "date"
    name: string
    placeholder?: string
}

export const Field: React.FC<FieldProps> = (props) => {
    return (
        <div>
            <label></label>
        </div>
    );
}