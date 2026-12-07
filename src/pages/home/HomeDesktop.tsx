import { useNavigate } from "react-router-dom";
import { Image } from "../../components/Image/Image";
import type { Home } from "../../lib/home";
import styles from "./HomeDesktop.module.css";
import { Button } from "../../components/Button/Button";

type Props = {
  content: Home;
};

export function HomeDesktop({ content }: Props) {
  const navigate = useNavigate();

  return (
    <main className={styles["home-page"]}>
      <div className={`page-container ${styles["content-container"]}`}>
        <div className={styles["left-container"]}>
          <h1>{content.headline}</h1>
          <p>{content.description}</p>
          <div className={styles["hero-actions"]}>
            <Button
              variant="secondary"
              size="md"
              label="Learn More"
              action={() => navigate("/about")}
            />
            <Button
              variant="outline"
              size="md"
              label="Our Services"
              action={() => navigate("/services")}
            />
          </div>
        </div>
        <Image
          src={content.imageUrl}
          shimmerColor="var(--color-primary)"
          alt=""
          className={styles["hero-image"]}
        />
      </div>
    </main>
  );
}
