import { useState, type CSSProperties } from "react";
import { Shimmer } from "../Shimmer/Shimmer";
import { loadedImageUrls } from "../Image/loadedImageUrls";
import styles from "./PageHero.module.css";

type PageHeroProps = {
  title: string;
  description: string;
  imageUrl?: string | null;
  isDesktop: boolean;
  className?: string;
};

function PageHeroContent({ title, description, imageUrl, isDesktop, className }: PageHeroProps) {
  const [imageStatus, setImageStatus] = useState<"loading" | "loaded" | "error">(() =>
    imageUrl && loadedImageUrls.has(imageUrl) ? "loaded" : "loading"
  );
  const isImageLoading = Boolean(imageUrl && imageStatus === "loading");
  const hasImage = Boolean(imageUrl && imageStatus === "loaded");

  return (
    <header
      className={[styles["hero-container"], className].filter(Boolean).join(" ")}
      data-has-image={hasImage}
      data-image-loading={isImageLoading}
      data-layout={isDesktop ? "desktop" : "mobile"}
      style={
        hasImage
          ? ({ "--hero-image": `url("${imageUrl}")` } as CSSProperties)
          : undefined
      }
    >
      {imageUrl && isImageLoading && (
        <img
          className={styles["image-preload"]}
          src={imageUrl}
          alt=""
          onLoad={() => {
            loadedImageUrls.add(imageUrl);
            setImageStatus("loaded");
          }}
          onError={() => setImageStatus("error")}
        />
      )}
      {imageUrl && <Shimmer active={isImageLoading} />}
      <div className="page-container">
        <div className={styles["text-content"]}>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
      </div>
    </header>
  );
}

export function PageHero(props: PageHeroProps) {
  return <PageHeroContent key={props.imageUrl} {...props} />;
}
