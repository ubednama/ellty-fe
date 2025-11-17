import { forwardRef, type ButtonHTMLAttributes } from 'react'

const Button = forwardRef<HTMLButtonElement, ButtonHTMLAttributes<HTMLButtonElement>>(
  ({ 
    children, 
    className = '', 
    disabled,
    ...props 
  }, ref) => {

    return (
      <button
        ref={ref}
        className={`bg-brand-secondary hover:bg-brand-secondary-hover text-sm px-5 py-2.5 rounded transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-1 text-primary w-full h-10 focus:ring-brand-secondary ${
          disabled ? "opacity-50 cursor-not-allowed" : ""
        } ${className}`}
        disabled={disabled}
        {...props}
      >
        {children}
      </button>
    );
  }
)

Button.displayName = 'Button'

export default Button