import Link from 'next/link';
import styles from "./page.module.css";

export default function Home() {
  return (
      <div className={styles.page}>
        <h1>Главная страница</h1>
        <Link href="/blog">
          Перейти в блог
        </Link>
      </div>
  );
}