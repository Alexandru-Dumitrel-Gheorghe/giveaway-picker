import styles from "./HowItWorks.module.css";

function renderHTML(html: string) {
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}

export default function HowItWorks({ dict }: { dict: any }) {
  return (
    <section className="section" id="how">
      <div className="container">
        <h2 className={styles.h2}>{dict.how_title}</h2>
        <ol className={styles.list}>
          <li>{dict.how_1}</li>
          <li>{renderHTML(dict.how_2)}</li>
          <li>{dict.how_3}</li>
        </ol>
      </div>
    </section>
  );
}
