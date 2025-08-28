import styles from '../../css/profile.module.css'

const LeftDiv = ()=>{
    return(
              <div className={styles.leftDiv}>
                <div className={styles.cardsWrapper}>
                  <div className={styles.card}>
                    <img src="/src/assets/c4.jpg" alt="" />
                    <h2>Hello Tengku</h2>
                    <p className={styles.quote}>
                      Quote of the Day: <br />
                      <span>“Believe You Can and You’re Halfway There”</span>
                    </p>
                  </div>
        
                  <div className={styles.card}>
                    <h3>Latest Memo</h3>
                    <div className={styles.memoHeader}>
                      <span>Title of Memo</span>
                      <span>12/12/2025 <br />2:00pm</span>
                    </div>
                    <p className={styles.memoText}>
                      Lorem Ipsum is simply dummy text of the printing and typesetting
                      industry. Lorem Ipsum has been the industry's standard dummy text ever
                      since the 1500s…Lorem Ipsum is simply dummy text of the printing and typesetting
                      industry. Lorem Ipsum has been the industry's standard dummy text ever
                      since the 1500s…
                    </p>
                    <button className={styles.memoButton}>See More</button>
                  </div>
                </div>
              </div>
    )
}

export default LeftDiv