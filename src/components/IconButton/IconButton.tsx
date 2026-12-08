import { Icon, type IconName } from "../Icon/Icon";
import styles from "./IconButton.module.css";

type IconButtonProps = {
  variant?: "primary" | "secondary" | "outline";
  icon: IconName;
  expandedIcon?: IconName | null;
  action: () => void;
  label: string;
  expanded?: boolean;
  controls?: string;
  className?: string;
};

export function IconButton({
  variant = "primary",
  icon,
  expandedIcon,
  action,
  label,
  expanded,
  controls,
  className,
}: IconButtonProps) {
  return (
    <button
      type="button"
      className={[styles.button, styles[variant], className].filter(Boolean).join(" ")}
      onClick={action}
      aria-label={label}
      aria-expanded={expanded}
      aria-controls={controls}
    >
      {expandedIcon ? (
        <span
          className={styles["icon-stack"]}
          aria-hidden="true"
        >
          <span className={styles["icon-closed"]}>
            <Icon
              name={icon}
              size="sm"
            />
          </span>
          <span className={styles["icon-open"]}>
            <Icon
              name={expandedIcon}
              size="sm"
            />
          </span>
        </span>
      ) : (
        <Icon
          name={icon}
          size="sm"
        />
      )}
    </button>
  );
}
