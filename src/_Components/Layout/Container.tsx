/* 1.0.0

Bug: if Container empty then remove {children}

*/

import React, {ElementType} from "react";

type ContainerProps = {
  children: React.ReactNode;
  className?: string;
  as?: ElementType; // Optional tag (div, section, main, etc.)
};

function Container({
  children,
  className = "",
  as: Tag = "div",
}: ContainerProps) {
  return (
    <Tag className={`${className}`}>
      {children}
    </Tag>
  );
}

export default Container;

