import type{InputFieldProps} from '../../types/auth'
import styles from "./InputField.module.css";

export const InputField = ({
    id,
    label,
    type = "text",
    name,
    value,
    placeholder,
    error,
    disabled = false,
    required = false,
    onChange,
}: InputFieldProps) => {
  
    const hasError = Boolean(error);

    return (
        <div  className={styles.field}>

           <label htmlFor={id}>
              {label}
           </label>

           <input
               id={id}
               name={name}
               type={type}
               value={value}
               placeholder={placeholder}
               disabled={disabled}
               required={required}
               aria-invalid={hasError}
               aria-describedby={
                hasError ? `${id}-error` : undefined
             }
             onChange={onChange}
           />

              {hasError && (
                <span
                   id={`${id}-error`}
                   className={styles.error}
                   >
                  {error}
                </span>
              )}

        </div>


    )


  
}