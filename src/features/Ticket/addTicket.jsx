import { useEffect, useState } from "react"
import { useCreateTicketMutation } from "../../app/apiSlices/ticketApiSlices"
import styles from '../../css/addTicket.module.css'

export const AddTicket = ({closeModal}) => {
    const [createTicket, { isLoading }] = useCreateTicketMutation()
    const [newTicket, setNewTicket] = useState({
        title: "",
        description: "",
        location: "",
        area: "",
        date: "",
        end_date: "",
        pic_name: "",//format
        pic_number: "",//format
        invoice_num: "",
        amount: 0,//format
        invoice_num_supplier: "",
        amount_supplier: 0,//format
        new_or_existing: "",//select option
        item_category: [],//skip
        permit: "",//select option
        item_standby: "",
        cabling_condition: "",//select option surface conceal N/A (required)
        ceiling_condition: "",//select option open, cant open N/A (required)
        training: "",// select option yes/no
        status: "pending",//pending, pending for training, done, cancelled (default pending)
        task_type: "",//installation, technical (required)
        confirmation_status: "waiting for date",//confirmed, waiting confirmation , waiting for date, cancelled, postponed (waiting for date)
        standby_status: "",//waiting standby, done standby, done pickup
        standby_remark: "",
        reason: "" //required when confirmation_status is cancelled or postponed
    })


    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            const result = await createTicket(newTicket).unwrap()

            if (result.success) {
                alert(`Ticket created successfully`, result.message)
            } else {
                alert(`error`, result.message, result.error)
            }
        } catch (error) {
            alert(`error creating ticket`, error)
        }
    }

    const handleChange = (e) => {
        e.preventDefault()

        const key = e.target.name
        const value = e.target.value

        setNewTicket(prev => ({
            ...prev,
            [key]: value
        }))

    }

    useEffect(()=>{
        console.log(newTicket)
    }, [newTicket])

    return (
        <form onSubmit={handleSubmit} className={styles.wholeModal}>
                <button className={styles.closeFormButton} onClick={closeModal}>X</button>
            <section className={styles.form}>
            <h2>Create Ticket</h2>
            <span style={{display: "block", padding: "10px", color: "red", backgroundColor: "rgb(255, 201, 203)", borderRadius: "2px" }}>For new jobs, please attach the payment slip and client-signed sales order for processing.</span>
            <div className={styles.leftrightDiv}>
            <div className={styles.leftDiv}>
                <label htmlFor="task_type" className={styles.label}>Task Type:
                <select
                    name="task_type"
                    id="task_type"
                    value={newTicket.task_type || ""}
                    onChange={handleChange}
                    required
                    className={styles.select}
                >
                    <option value="" disabled>-</option>
                    <option value="installation">Installation</option>
                    <option value="technical">Technical</option>
                </select>
            </label>

            <label htmlFor="title" className={styles.label}>Title:
                <input type="text"
                    name="title"
                    value={newTicket.title}
                    onChange={handleChange}
                    required
                    className={styles.input}
                />
            </label>

            <label htmlFor="description" className={styles.label}>Description:
                <textarea 
                    name="description"
                    id="description"
                    value={newTicket.description}
                    onChange={handleChange}
                    rows={14}
                    required
                    className={styles.textarea}>
                </textarea>
            </label>

            <label htmlFor="item_standby" className={styles.label}>Item Standby:
                <input type="text"
                    name="item_standby"
                    id="item_standby"
                    value={newTicket.item_standby}
                    onChange={handleChange}
                    className={styles.input}
                />
            </label>

            <label htmlFor="date" className={styles.label}>Date:
                <input type="date"
                    name="date"
                    id="date"
                    value={newTicket.date}
                    onChange={handleChange}
                    className={styles.input}
                />
            </label>

            <label htmlFor="end_date" className={styles.label}>End Date:
                <input type="date"
                    name="end_date"
                    id="end_date"
                    value={newTicket.end_date}
                    onChange={handleChange}
                    className={styles.input}
                />
            </label>

            <label htmlFor="start_time" className={styles.label}>Start Time:
                <input type="time"
                    name="start_time"
                    id="start_time"
                    value={newTicket.start_time}
                    onChange={handleChange}
                    className={styles.input}
                />
            </label>

            <label htmlFor="end_time" className={styles.label}>End Time:
                <input type="time"
                    name="end_time"
                    id="end_time"
                    value={newTicket.end_time}
                    onChange={handleChange}
                    className={styles.input}
                />
            </label>

            <label htmlFor="location" className={styles.label}>Location:
                <input type="text"
                    name="location"
                    value={newTicket.location}
                    onChange={handleChange}
                    required
                    className={styles.input}
                />
            </label>

            <label htmlFor="area" className={styles.label}>Area:
                <input type="text"
                    name="area"
                    value={newTicket.area}
                    onChange={handleChange}
                    required
                    className={styles.input}
                />
            </label>

            <label htmlFor="new_or_existing" className={styles.label}>New or Existing:
                <select
                    name="new_or_existing"
                    id="new_or_existing"
                    value={newTicket.new_or_existing || ""}
                    onChange={handleChange}
                    className={styles.select}
                >
                    <option value="" disabled>-</option>
                    <option value="New">New</option>
                    <option value="Existing">Existing</option>
                </select>
            </label>

            <label htmlFor="confirmation_status" className={styles.label}>Confirmation Status:
                <select
                    name="confirmation_status"
                    id="confirmation_status"
                    value={newTicket.confirmation_status || ""}
                    onChange={handleChange}
                    required
                    className={styles.select}
                >
                    <option value="waiting for date">Waiting For Date</option>
                    <option value="waiting confirmation">Waiting Confirmation</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="cancelled">Cancelled</option>
                    <option value="postponed">Postponed</option>
                </select>
            </label>


            </div>
            <div className={styles.rightDiv}>
            <label htmlFor="pic_name" className={styles.label}>PIC Name:
                <input type="text"
                    name="pic_name"
                    id="pic_name"
                    value={newTicket.pic_name}
                    onChange={handleChange}
                    pattern="[A-Za-z@' ]+"
                    title="Only letters, @, ' and spaces are allowed"
                    className={styles.input}
                />
            </label>

            <label htmlFor="pic_number" className={styles.label}>PIC Number:
                <input type="text"
                    name="pic_number"
                    id="pic_number"
                    value={newTicket.pic_number}
                    onChange={handleChange}
                    pattern="[0-9+]+"
                    title="Only numbers and + are allowed"
                    className={styles.input}
                />
            </label>

            <label htmlFor="training" className={styles.label}>Training:
                <select
                    name="training"
                    id="training"
                    value={newTicket.training || ""}
                    onChange={handleChange}
                    className={styles.select}
                >
                    <option value="" disabled>-</option>
                    <option value="yes">Yes</option>
                    <option value="no">No</option>
                </select>
            </label>

            <label htmlFor="permit" className={styles.label}>Permit:
                <select
                    name="permit"
                    id="permit"
                    value={newTicket.permit || ""}
                    onChange={handleChange}
                    className={styles.select}
                >
                    <option value="" disabled>-</option>
                    <option value="yes">Yes</option>
                    <option value="no">No</option>
                </select>
            </label>

            <label htmlFor="invoice_num" className={styles.label}>Invoice Number:
                <input type="text"
                    name="invoice_num"
                    id="invoice_num"
                    value={newTicket.invoice_num}
                    onChange={handleChange}
                    className={styles.input}
                />
            </label>

            <label htmlFor="amount" className={styles.label}>Amount:
                <input type="text"
                    name="amount"
                    id="amount"
                    value={newTicket.amount}
                    onChange={handleChange}
                    className={styles.input}
                />
            </label>

            <label htmlFor="invoice_num_supplier" className={styles.label}>Invoice Number Supplier:
                <input type="text"
                    name="invoice_num_supplier"
                    id="invoice_num_supplier"
                    value={newTicket.invoice_num_supplier}
                    onChange={handleChange}
                    className={styles.input}
                />
            </label>

            <label htmlFor="amount_supplier" className={styles.label}>Amount Supplier:
                <input type="text"
                    name="amount_supplier"
                    id="amount_supplier"
                    value={newTicket.amount_supplier}
                    onChange={handleChange}
                    className={styles.input}
                />
            </label>

            <label htmlFor="status" className={styles.label}>Status:
                <select
                    name="status"
                    id="status"
                    value={newTicket.status}
                    onChange={handleChange}
                    required
                    className={styles.select}
                >
                    <option value="pending">Pending</option>
                    <option value="pending for training">Pending For Training</option>
                    <option value="done">Done</option>
                    <option value="cancelled">Cancelled</option>
                </select>
            </label>

            <label htmlFor="standby_status" className={styles.label}>Standby Status:
                <select
                    name="standby_status"
                    id="standby_status"
                    value={newTicket.standby_status}
                    onChange={handleChange}
                    required
                    className={styles.select}
                >
                    <option value="" disabled>-</option>
                    <option value="waiting standby">Waiting Standby</option>
                    <option value="done standby">Done Standby</option>
                    <option value="done pickup">Done Pickup</option>
                </select>
            </label>

            <label htmlFor="standby_remark" className={styles.label}>Standby Remark:
                <input type="text"
                    name="standby_remark"
                    id="standby_remark"
                    value={newTicket.standby_remark}
                    onChange={handleChange}
                    className={styles.input}
                />
            </label>

            <label htmlFor="reason" className={styles.label}>Reason:
                <input
                    type="text"
                    name="reason"
                    id="reason"
                    value={newTicket.reason}
                    onChange={handleChange}
                    required={newTicket.confirmation_status === "cancelled" || newTicket.confirmation_status === "postponed"}
                    className={styles.input}
                    title="Give a Reason for Cancelling / Postpone"
                />
            </label>

             <label htmlFor="cabling_condition" className={styles.label}>Cabling Condition:
                <select
                    name="cabling_condition"
                    id="cabling_condition"
                    value={newTicket.cabling_condition}
                    onChange={handleChange}
                    required
                    className={styles.select}
                >
                    <option value="" disabled>-</option>
                    <option value="surface">Surface</option>
                    <option value="conceal">Conceal</option>
                    <option value="N/A">N/A</option>
                </select>
            </label>

            <label htmlFor="ceiling_condition" className={styles.label}>Ceiling Condition:
                <select
                    name="ceiling_condition"
                    id="ceiling_condition"
                    value={newTicket.ceiling_condition}
                    onChange={handleChange}
                    required
                    className={styles.select}
                >
                    <option value="" disabled>-</option>
                    <option value="open">Open</option>
                    <option value="can't open">Can't Open</option>
                    <option value="N/A">N/A</option>
                </select>
            </label>

            </div>
            </div>

            <button type="submit" disabled={isLoading} className={styles.button}>Create ticket</button>
            </section>
        </form>
    )
}
