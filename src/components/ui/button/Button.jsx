import { forwardRef } from 'react';
import { useNavigate } from 'react-router';
import './Button.scss';

const Button = forwardRef(({ children, onClick, className = '', id, href, newTab = false, disabled = false, type = 'button' }, ref) => {
    const navigate = useNavigate();

    // Handle button clicks
    const handleClick = (e) => {
        if (disabled) return;
        if (onClick) onClick(e);
        if (e.defaultPrevented) return;

        // Handle different kinds of protocols
        if (href) {
            if (/^(https?:|mailto:|tel:)/.test(href)) {
                if (newTab) {
                    window.open(href, '_blank', 'noopener,noreferrer');
                } else {
                    window.location.href = href;
                }
            }
            // Navigate to in-app pages
            else {
                navigate(href.startsWith('/') ? href : `/${href}`);
            }
        }
    };

    // Render the button
    return (
        <button id={id} ref={ref} type={type} className={`btn ${className}`} onClick={handleClick} disabled={disabled}>
            {children}
        </button>
    );
});

export default Button;