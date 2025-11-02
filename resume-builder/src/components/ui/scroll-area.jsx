
export const ScrollArea = ({ children, className = '', ...props }) => {
  return (
    <div
      className={`relative overflow-auto ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
