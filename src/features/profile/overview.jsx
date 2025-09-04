import styles from '../../css/ticket.module.css'
import { useGetTicketsQuery, selectAllTickets } from '../../app/apiSlices/ticketApiSlices'

const overview = ({c_status, start_date, end_date})=>{

    const { data: allData } = useGetTicketsQuery({ page: 1, limit: 'none', sort: `id:asc`, fields: 'id,status', confirmation_status: c_status, date_gte: start_date, date_lte: end_date  }) //fetch - pass the argument inside the object

    const ticketsAll = allData?.ids.map(id => allData.entities[id] || [])
    return(
        <div className={styles.statsOverview}>
                            <div className={styles.statCard}>
                                <h4>{allData?.meta?.total}</h4>
                                <p>Total Tasks</p>
                            </div>
                            <div className={styles.statCardPending}>
                                <h4>{ticketsAll?.filter(ticket => ticket.status === "Pending").length ?? 0}</h4>
                                <p>Pending</p>
                            </div>
                            <div className={styles.statCardProgress}>
                                <h4>{ticketsAll?.filter(ticket => ticket.status === "pending for training").length ?? 0}</h4>
                                <p>Pending For Training</p>
                            </div>
                            <div className={styles.statCardDone}>
                                <h4>{ticketsAll?.filter(ticket => ticket.status === "done").length ?? 0}</h4>
                                <p>Done</p>
                            </div>
                            <div className={styles.statCardCancelled}>
                                <h4>{ticketsAll?.filter(ticket => ticket.status === "Cancelled").length ?? 0}</h4>
                                <p>Cancelled</p>
                            </div>
                        </div>

        
    )
}


export default overview