// import style from "./Cart1.module.css";

export default function Index() {
  return (
    <section className={style.cartbox}>

      <div className={style.afterbox} >

        <img src="./jonat.svg" alt="Jonathan img" className={style.img} />

        <div className={style.aftertext}>

          <h2 className={style.name} >Jonathan Michael</h2>

          <p className={style.surname}>Verified Graduate</p>

        </div>

      </div>

      <div>

        <h2 className={style.title}>The team was very supportive and kept me motivated</h2>

        <p className={style.text}>“ I started as a total newbie with virtually no coding skills. I now work as a mobile engineer for a big company. This was one of the best investments I’ve made in myself. “</p>

      </div>
    </section>)
}
