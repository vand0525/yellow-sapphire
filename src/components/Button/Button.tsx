import { Icon, type IconName } from "../Icon/Icon";
import styles from "./Button.module.css";

type ButtonProps = {
  variant: "primary" | "secondary" | "outline";
  size: "md" | "lg";
  action: () => void;
  label: string;
  icon?: IconName | null;
};

export function Button({ variant, size, action, label, icon }: ButtonProps) {
  return (
    <button
      type="button"
      className={`${styles.button} ${styles[variant]} ${styles[size]}`}
      onClick={action}
    >
      {label}
      {icon && (
        <Icon
          name={icon}
          size="sm"
        />
      )}
    </button>
  );
}
