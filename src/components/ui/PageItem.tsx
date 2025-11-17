import { useId } from 'react'
import type { FC } from 'react'
import Checkbox from './Checkbox'

interface PageItemProps {
  pageNumber: number
  checked: boolean
  onChange: () => void
  className?: string
}

const PageItem: FC<PageItemProps> = ({ 
  pageNumber, 
  checked, 
  onChange,
  className = '' 
}) => {
  const labelId = useId()
  return (
    <div
      className={`flex items-center justify-between py-2 pl-1.5 -mt-px ${className}`}
    >
      <span className="text-sm font-normal text-primary" id={labelId}>
        Page {pageNumber}
      </span>
      <Checkbox
        checked={checked}
        onChange={onChange}
        aria-labelledby={labelId}
      />
    </div>
  );
}

export default PageItem;