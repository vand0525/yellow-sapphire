import { Icon, type IconName } from "../Icon/Icon";
import styles from "./Button.module.css";

type ButtonProps = {
  variant: "primary" | "secondary" | "outline";
  size: "sm" | "md" | "lg";
  action: () => void;
  label: string;
  icon?: IconName | null;
  fullWidth?: boolean;
  disabled?: boolean;
};

export function Button({
  variant,
  size,
  action,
  label,
  icon,
  fullWidth = false,
  disabled = false,
}: ButtonProps) {
  return (
    <button
      type="button"
      className={`${styles.button} ${styles[variant]} ${styles[size]}${
        fullWidth ? ` ${styles.fullWidth}` : ""
      }`}
      onClick={action}
      disabled={disabled}
    >
      <span className={styles.label}>{label}</span>
      {icon && (
        <Icon
          name={icon}
          size="sm"
          className={styles.icon}
        />
      )}
    </button>
  );
}
