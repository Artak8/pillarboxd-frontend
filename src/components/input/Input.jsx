
import { forwardRef } from 'react';
import './Input.scss';

const Input = forwardRef(({
    className = '',
    id,
    name,
    type = 'text',
    value,
    defaultValue,
    onChange,
    onBlur,
    onFocus,
    placeholder = '',
    disabled = false,
    required = false,
    readOnly = false,
    autoComplete,
    min,
    max,
    step,
    maxLength,
    minLength,
    pattern
}, ref) => {

    // Construct the input
    return (
        <input
            id={id}
            ref={ref}
            name={name}
            type={type}
            className={`input ${className}`}
            value={value}
            defaultValue={defaultValue}
            onChange={onChange}
            onBlur={onBlur}
            onFocus={onFocus}
            placeholder={placeholder}
            disabled={disabled}
            required={required}
            readOnly={readOnly}
            autoComplete={autoComplete}
            min={min}
            max={max}
            step={step}
            maxLength={maxLength}
            minLength={minLength}
            pattern={pattern}
        />
    );
});

Input.displayName = 'Input';

export default Input;