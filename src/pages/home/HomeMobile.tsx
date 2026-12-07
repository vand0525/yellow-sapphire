import { useNavigate } from "react-router-dom";
import { Button } from "../../components/Button/Button";
import { Image } from "../../components/Image/Image";
import type { Home } from "../../lib/home";
import styles from "./HomeMobile.module.css";

type Props = {
  content: Home;
};

export function HomeMobile({ content }: Props) {
  const navigate = useNavigate();

  return (
    <main className={styles["home-page"]}>
      <div className={`page-container ${styles["content-container"]}`}>
        <div className={styles["hero-copy"]}>
          <h1>{content.headline}</h1>
          <p>{content.description}</p>
        </div>

        <Image
          src={content.imageUrl}
          shimmerColor="var(--color-primary)"
          alt=""
          className={styles["hero-image"]}
        />

        <div className={styles["hero-actions"]}>
          <Button
            variant="secondary"
            size="md"
            label="Learn More"
            fullWidth
            action={() => navigate("/about")}
          />
          <Button
            variant="outline"
            size="md"
            label="Our Services"
            fullWidth
            action={() => navigate("/services")}
          />
        </div>
      </div>
    </main>
  );
}
