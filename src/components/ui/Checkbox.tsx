import {
  forwardRef,
  useImperativeHandle,
  useRef,
  useEffect,
  type InputHTMLAttributes,
} from "react";
import CheckmarkIcon from "./CheckmarkIcon";

interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  indeterminate?: boolean;
  containerClassName?: string;
}

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ 
    className = "", 
    containerClassName = "", 
    indeterminate = false, 
    checked, 
    disabled,
    onChange,
    ...props 
  }, ref) => {
    const inputRef = useRef<HTMLInputElement>(null);

    // Expose the input ref to parent components
    useImperativeHandle(ref, () => inputRef.current!);

    // Update indeterminate state when prop changes
    useEffect(() => {
      if (inputRef.current) {
        inputRef.current.indeterminate = indeterminate;
      }
    }, [indeterminate]);

    // Handle visual checkbox click
    const handleCheckboxClick = () => {
      if (disabled || !onChange) return;
      
      const event = new Event('change', { bubbles: true });
      inputRef.current?.dispatchEvent(event);
      onChange(event as unknown as React.ChangeEvent<HTMLInputElement>);
    };
    
    const getCheckboxStyles = () => {
      const baseStyles = 'size-[23px] rounded-md border cursor-pointer transition-all duration-200 flex items-center justify-center';
      
      if (disabled) {
        return `${baseStyles} opacity-50 cursor-not-allowed`;
      }
      
      if (checked) {
        return `${baseStyles} bg-blue-600 border-blue-600`;
      }
      
      return `${baseStyles} bg-white border-gray-200 hover:border-gray-400`;
    };

    return (
      <div className={`size-[35px] flex items-center justify-center ${containerClassName}`}>
        <input
          ref={inputRef}
          type="checkbox"
          className="sr-only"
          checked={checked}
          disabled={disabled}
          onChange={onChange}
          aria-checked={indeterminate ? 'mixed' : checked ? 'true' : 'false'}
          {...props}
        />
        
        <div
          className={`${getCheckboxStyles()} ${className}`}
          onClick={handleCheckboxClick}
          aria-hidden="true"
        >
          {checked && <CheckmarkIcon />}
        </div>
      </div>
    );
  }
);

Checkbox.displayName = "Checkbox";

export default Checkbox;
