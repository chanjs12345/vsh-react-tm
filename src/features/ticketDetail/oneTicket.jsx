import styles from "../../css/oneTicket.module.css"
import { useParams } from "react-router-dom"
import { useGetTicketsQuery } from "../../app/apiSlices/ticketApiSlices"
import { FaBuilding, FaCalendar, FaEdit, FaCalendarAlt, FaDollarSign, FaEye, FaFolder, FaHistory, FaMapPin, FaMoneyBill, FaPenSquare, FaPhone, FaPhoneAlt, FaRegCalendar, FaRegCalendarAlt, FaTasks, FaUser, FaUserFriends, FaWrench, FaArrowLeft, FaFileAlt, FaPrint, FaDownload } from "react-icons/fa"
import { FaCalendarPlus, FaLaptopFile, FaMessage, FaPhoneFlip, FaScrewdriverWrench } from "react-icons/fa6"

export function OneTicket() {
    const { id } = useParams()

    const { data, isLoading, isSuccess } = useGetTicketsQuery({ id: id })

    const ticket = data?.entities[id]

    console.log(ticket)

    if (isLoading) return <div>Loading...</div>

    if (!ticket || !isSuccess) return <div>No ticket found. Error getting ticket</div>

    return (


        <div className={styles.allContainer}>
        <div className={styles.topContainer}>
            <div className={styles.navBar}>
            <div className={styles.navButton1}>
                <button><FaArrowLeft/>Back</button>
                <button>Confirmed Tickets</button>
                <button>Open Tickets</button>
            </div>
            <div className={styles.navButton2}>
                <button>Message<FaMessage/></button>
                <button>Dupicate</button>
                <button>Print as PDF<FaDownload/></button>
            </div>
            </div>
            <div className={styles.byWho}>
                <p>
                    Created by JEREMY at: 13:08 (2 Jan 2025)
                </p>
                <p>
                    Last updated by CHERYL at: 17:10 (5 May 2025)
                </p>
            </div>
        </div>
        <div className={styles.ticketContainer}>
            <div className={styles.ticketPart}>
                {/* Header */}
                <div className={styles.header}>
                    <div>
                        <h1 className={styles.headerTitle}>Ticket #{ticket.id}</h1>
                        <p className={styles.headerSubtitle}>Task Type: {ticket.task_type}</p>
                    </div>
                    <div className={styles.headerActions}>
                        <span className={styles.statusBadge}>⏱ {ticket.status}</span>
                        <button className={styles.updateButton}><FaEdit/></button>
                    </div>
                </div>

                <div className={styles.mainGrid}>
                    {/* Main Content */}
                    <div className={styles.mainContent}>
                        {/* Client Information */}
                        <div className={styles.card}>
                            <div className={styles.cardHeader}>
                                <h2 className={styles.cardTitle}><FaUserFriends /> Client Info</h2>
                            </div>
                            <div className={`${styles.cardContent} ${styles.spaceY4}`}>
                                <div>
                                    <h3 className={styles.clientName}>{ticket.title}</h3>
                                    <p className={styles.clientType}>{ticket.new_or_existing} Client</p>
                                </div>

                                <div className={styles.infoGrid}>
                                    <div className={styles.infoItem}>
                                        <span className={styles.infoIcon}><FaMapPin /></span>
                                        <div>
                                            <p className={styles.infoLabel}>Location</p>
                                            <p className={styles.infoValue}>{ticket.location}</p>
                                            <p className={styles.infoValue}>Area: {ticket.area}</p>
                                        </div>
                                    </div>

                                    <div className={styles.infoItem}>
                                        <span className={styles.infoIcon}><FaUser /></span>
                                        <div>
                                            <p className={styles.infoLabel}>Person in Charge</p>
                                            <p className={styles.infoValue}>{ticket.pic_name}</p>
                                            <p className={styles.infoValue}><FaPhoneAlt /> {ticket.pic_number}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Task Details */}
                        <div className={styles.card}>
                            <div className={styles.cardHeader}>
                                <h2 className={styles.cardTitle}><FaTasks />Task Details</h2>
                            </div>
                            <div className={`${styles.cardContent} ${styles.spaceY4}`}>
                                <div>
                                    {/* <span className={styles.taskBadge}>Technical</span> */}
                                    <h4 className={styles.sectionTitle}>Description</h4>
                                    <p className={styles.infoValue}>{ticket.description}</p>
                                </div>

                                <hr className={styles.separator} />

                                <div>
                                    <p className={styles.infoValue}> <b>Ceiling:</b> {ticket.ceiling_condition}</p>
                                    {/* <p className={styles.infoValue}>F22 Issue again keep hang</p> */}
                                    <p className={styles.infoValue}> <b>Cabling:</b> {ticket.cabling_condition}</p>
                                </div>

                                <hr className={styles.separator} />

                                <div>
                                    <h4 className={styles.sectionTitle}>Items Need Standby</h4>
                                    <div className={styles.equipmentList}>
                                        <div className={styles.equipmentItem}>
                                            <span className={styles.equipmentBadge}>Item:</span>
                                            <span className={styles.equipmentText}>{ticket.item_standby}</span>
                                        </div>
                                        <div className={styles.equipmentItem}>
                                            <span className={styles.equipmentBadge}>Remark:</span>
                                            <span className={styles.equipmentText}>{ticket.standby_remark}</span>
                                        </div>
                                        <div className={styles.equipmentItem}>
                                            <span style={{ backgroundColor: 'lightyellow' }} className={styles.equipmentBadge}>Status:</span>
                                            <span className={styles.equipmentText}>{ticket.standby_status} <button><FaEdit/></button></span>
                                        </div>
                                    </div>
                                </div>

                                <hr className={styles.separator} />

                                <div className={styles.detailsGrid}>
                                    <div>
                                        <p className={styles.detailLabel}>Category</p>
                                        <p className={styles.detailValue}>{ticket.item_category}</p>
                                    </div>
                                    <div>
                                        <p className={styles.detailLabel}>Permit Required</p>
                                        <p className={styles.detailValue}>{ticket.permit}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className={styles.card}>
                            <div className={styles.cardHeader}>
                                <h2 className={styles.cardTitle}><FaFolder />Attachments</h2>
                            </div>
                            <div className={`${styles.cardContent} ${styles.spaceY3}`}>
                                <div className={styles.spaceY2}>
                                    <button className={styles.mediaButton}>Add Media</button>
                                    <button className={`${styles.mediaButton} ${styles.removeMediaButton}`}>Remove Media</button>
                                    <p className={styles.helpText}>No media available</p>
                                </div>
                            </div>
                        </div>
                    </div>


                    {/* Sidebar */}
                    <div className={styles.sidebar}>
                        {/* Schedule */}
                        <div className={styles.card}>
                            <div className={styles.cardHeader}>
                                <h2 className={styles.cardTitle}><FaRegCalendarAlt /> Schedule</h2>
                            </div>
                            <div className={`${styles.cardContent} ${styles.spaceY3}`}>
                                <div>
                                    <p className={styles.detailLabel}>Date:</p>
                                    <p className={styles.detailValue}>{ticket.date} {(ticket?.end_date && ticket?.date !== ticket?.end_date) ? `-${ticket.end_date}` : ''}</p>
                                </div>
                                <div className={styles.scheduleGrid}>
                                    <div>
                                        <p className={styles.detailLabel}>Start:</p>
                                        <p className={styles.detailValue}>{ticket.start_time}</p>
                                    </div>
                                    <div>
                                        <p className={styles.detailLabel}>End:</p>
                                        <p className={styles.detailValue}>{ticket.end_time}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Assignment */}
                        <div className={styles.card}>
                            <div className={styles.cardHeader}>
                                <h2 className={styles.cardTitle}><FaScrewdriverWrench /> Assignment</h2>
                            </div>
                            <div className={`${styles.cardContent} ${styles.spaceY3}`}>
                                <div>
                                    <p className={styles.detailLabel}>sales in Charge</p>
                                    <p className={styles.detailValue}>{ticket.assigned_by}</p>
                                </div>
                                <div>
                                    <p className={styles.detailLabel}>Technician / Installer</p>
                                    {ticket.assignees.map(user=>(<p className={styles.detailValue}>{user}</p>))}
                                </div>
                            </div>
                        </div>

                        {/* Financial */}
                        <div className={styles.card}>
                            <div className={styles.cardHeader}>
                                <h2 className={styles.cardTitle}><FaDollarSign /> Financial Details</h2>
                            </div>
                            <div className={`${styles.cardContent} ${styles.spaceY3}`}>
                                <div>
                                    <p className={styles.detailLabel}>Sales Invoice</p>
                                    <p className={styles.detailValue}>{ticket.invoice_num}</p>
                                </div>
                                <div>
                                    <p className={styles.detailLabel}>Amount</p>
                                    <p className={styles.detailValue}>RM {ticket.amount}</p>
                                </div>
                                <div>
                                    <p className={styles.detailLabel}>Supplier Invoice</p>
                                    <p className={styles.detailValue}>{ticket.invoice_num_supplier}</p>
                                </div>
                                <div>
                                    <p className={styles.detailLabel}>Supplier Amount</p>
                                    <p className={styles.detailValue}>RM {ticket.amount_supplier}</p>
                                </div>
                            </div>
                        </div>

                        {/* Logs */}
                        <div className={styles.card}>
                            <div className={styles.cardHeader}>
                                <h2 className={styles.cardTitle}><FaHistory />logs</h2>
                            </div>
                            <div className={`${styles.cardContent} ${styles.spaceY3}`}>
                                <button className={styles.actionButton}><FaEye />View Ticket Logs</button>
                                <p className={styles.helpText}>No changes been done</p>

                                <hr className={styles.separator} />
                            </div>
                        </div>

                    </div>
                </div>

            </div>

            <div className={styles.reportPart}>

            </div>


        </div>
        </div>
        
    )
}
