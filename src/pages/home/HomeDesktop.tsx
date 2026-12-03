import { Image } from '../../components/Image/Image';
import type { Home } from '../../lib/home';
import styles from './HomeDesktop.module.css';

type Props = {
  content: Home;
};

export function HomeDesktop({ content }: Props) {
  return (
    <main className={styles.root}>
      <h1>{content.headline}</h1>
      <p>{content.description}</p>
      <Image
        src={content.imageUrl}
        alt=""
        className={styles.hero}
      />
    </main>
  );
}
