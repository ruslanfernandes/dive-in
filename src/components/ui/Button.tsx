export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "secondary";
  size?: "default" | "sm" | "lg" | "icon";
  children: React.ReactNode;
}

const buttonData = {
  variants: {
    primary: "bg-primary text-primary-foreground hover:bg-primary/90",
    outline:
      "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
    secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
  },
  size: {
    default: "h-10 px-4 py-2",
    sm: "h-9 rounded-md px-3",
    lg: "h-11 rounded-md px-8",
    icon: "h-10 w-10",
  },
} as const;

const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  size = "default",
  children,
  ...rest
}) => {
  const variantClass = buttonData.variants[variant];
  const sizeClass = buttonData.size[size];

  return (
    <button
      type="button"
      className={`${variantClass} ${sizeClass}`}
      {...rest} // ← onClick, disabled, aria-*, type, etc. all get forwarded!
    >
      {children}
    </button>
  );
};

export default Button;
