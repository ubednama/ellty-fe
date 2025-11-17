import { forwardRef, useId } from 'react'
import Checkbox from './Checkbox'

interface HeaderContainerProps {
  title: string
  checked: boolean
  indeterminate?: boolean
  onChange: () => void
  ariaLabel: string
  className?: string
}

const HeaderContainer = forwardRef<HTMLInputElement, HeaderContainerProps>(
  ({ title, checked, indeterminate = false, onChange, ariaLabel, className = '' }, ref) => {
    const labelId = useId()
    return (
      <div 
        className={`flex items-center justify-between h-[42px] py-2 pl-1.5 ${className}`}
      >
        <h2 
          className="font-normal text-sm leading-[130%] text-primary"
          id={labelId}
        >
          {title}
        </h2>
        <Checkbox
          checked={checked}
          indeterminate={indeterminate}
          onChange={onChange}
          aria-label={ariaLabel}
          aria-labelledby={labelId}
          ref={ref}
        />
      </div>
    )
  }
)

HeaderContainer.displayName = 'HeaderContainer'

export default HeaderContainer;