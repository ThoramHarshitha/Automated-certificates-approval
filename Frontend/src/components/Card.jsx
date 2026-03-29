const Card = ({ children, className = '', ...props }) => {
  return (
    <div
      className={`bg-white rounded-lg shadow-sm border border-slate-200 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;

