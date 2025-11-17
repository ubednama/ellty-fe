import type { FC } from 'react';

interface CheckmarkIconProps {
  className?: string;
}

const CheckmarkIcon: FC<CheckmarkIconProps> = ({ className = "w-3 h-3" }) => {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M2 6L4.5 8.5L10 3"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default CheckmarkIcon;