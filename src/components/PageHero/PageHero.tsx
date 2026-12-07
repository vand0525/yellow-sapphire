import type { CSSProperties } from "react";
import styles from "./PageHero.module.css";

type PageHeroProps = {
  title: string;
  description: string;
  imageUrl?: string | null;
  isDesktop: boolean;
};

export function PageHero({ title, description, imageUrl, isDesktop }: PageHeroProps) {
  return (
    <header
      className={styles["hero-container"]}
      data-has-image={Boolean(imageUrl)}
      data-layout={isDesktop ? "desktop" : "mobile"}
      style={
        imageUrl
          ? ({ "--hero-image": `url("${imageUrl}")` } as CSSProperties)
          : undefined
      }
    >
      <div className="page-container">
        <div className={styles["text-content"]}>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
      </div>
    </header>
  );
}
