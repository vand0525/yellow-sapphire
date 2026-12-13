import logoMark from '../../assets/logo-mark.svg';
import styles from './StatusPage.module.css';

type StatusPageProps = {
  title: string;
};

export function StatusPage({ title }: StatusPageProps) {
  return (
    <main className={styles.page}>
      <img className={styles.mark} src={logoMark} alt="Yellow Sapphire" />
      <h1 className={styles.title}>{title}</h1>
      <a className={styles.home} href="/">Back to home</a>
    </main>
  );
}
