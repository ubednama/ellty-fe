import type { HTMLAttributes, FC } from "react";

interface DividerProps extends HTMLAttributes<HTMLHRElement> {
  className?: string;
}

const Divider: FC<DividerProps> = ({ className = "", ...props }) => {
  return (
    <hr
      className={`border-[0.7px] border-gray-main w-full ${className}`}
      style={{
        height: "0px",
        borderStyle: "solid",
        margin: 0,
      }}
      {...props}
    />
  );
};

export default Divider;
