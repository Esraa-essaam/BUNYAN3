import styles from "./CardStatus.module.css";

function CardStatus ({counter , title, icon}){
return (
<>

{/* parent card */}
<div  className={`${styles.CardStatus} d-flex align-items-center`}>

    {/* Icone parent */}
    <div className={`${styles.icon} d-flex align-items-center justify-content-center w-100`}>
{icon}
        {/* <i class="fa-solid fa-building"></i> */}

    </div>

        {/* Info */}

    <div className={`${styles.info} d-flex align-items-center flex-column w-100 gap-2`}>


        <span className={styles.counter}>{counter}</span>
        <span className={styles.title}>{title}</span>


    </div>
</div>

</>
)
}

export default CardStatus;