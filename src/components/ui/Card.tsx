import type { ReactNode, FC } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
}

const Card: FC<CardProps> = ({ 
  children, 
  className = '' 
}) => {
  return (
    <div
      className={`bg-white rounded-md border border-gray-primary px-2.5 w-[370px] ${className} `}
      style={{
        boxShadow: "0px 8px 15px 0px #1414141F, 0px 0px 4px 0px #1414141A",
      }}
    >
      {children}
    </div>
  );
}

export default Card;