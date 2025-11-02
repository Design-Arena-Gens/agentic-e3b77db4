export function Card({ className = "", children }) {
  return (
    <div className={`glass rounded-xl ${className}`}>
      {children}
    </div>
  );
}

export function CardContent({ className = "", children }) {
  return <div className={`p-6 md:p-8 ${className}`}>{children}</div>;
}
