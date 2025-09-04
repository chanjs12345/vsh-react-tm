import React, { useEffect, useState } from 'react'
import { useGetTicketsQuery } from '../../app/apiSlices/ticketApiSlices'
import styles from '../../css/ticket.module.css'
import { useNavigate } from 'react-router-dom'
import Overview from '../profile/overview'
import Modal from 'react-modal'
import { AddTicket } from './addTicket'
import { modalStyles } from '../../css/modalStyle'
import { FaEdit, FaEye } from 'react-icons/fa'
import { useSelector, useDispatch } from 'react-redux'
import { setSelectedDate, setSelectedEndDate } from '../../app/slices/filterSlice'


export const ConfirmedTickets = () => {
    const [page, setPage] = useState(1);
    const [sorting, setSorting] = useState({ column: 'id', arrangement: 'desc' });
    const [filters, setFilters] = useState(["id", "task_type", "title", "description", "assigned_by", "assignees", "confirmation_status", "status"]); // start empty (show all first)
    const [showFilters, setShowFilters] = useState(false);
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [status, setStatus] = useState('');
    const [openCreateModal, setOpenCreateModal] = useState(false);
    const {selectedDate, selectedEndDate} = useSelector((state)=> state.filters)

    const { data: allData } = useGetTicketsQuery({ page: 1, limit: 'none', sort: `id:asc`, fields: 'id,status', confirmation_status: "confirmed" })
    const { data: OneTicket } = useGetTicketsQuery({ page: 1, limit: 1, sort: `id:asc` })
    const { data, isLoading } = useGetTicketsQuery(
        {
            page,
            limit: 10,
            sort: `${sorting.column}:${sorting.arrangement}`,
            date_gte: selectedDate,
            date_lte: selectedEndDate,
            status,
            confirmation_status: "confirmed"
        },
        { refetchOnMountOrArgChange: true }
    )

    const dispatch = useDispatch()

    console.log(data)

    const ticketHeader = OneTicket?.entities && OneTicket.ids?.length > 0
        ? Object.keys(OneTicket.entities[OneTicket.ids[0]])
        : []

    const ticketsAll = allData?.ids?.map(id => allData.entities[id]) || []
    const tickets = data?.ids?.map(id => data.entities[id]) || []
    const totalPage = data?.meta?.totalPages

    const navigate = useNavigate();

    // in your component
    useEffect(() => {
        if (totalPage === 0) {
            setPage(1); // reset if no results
        } else if (page > totalPage) {
            setPage(1); // reset if current page is out of range
        }
    }, [totalPage]);


    function handleSort(columnName) {
        if (sorting.column === columnName) {
            setSorting({
                column: columnName,
                arrangement: sorting.arrangement === 'asc' ? 'desc' : 'asc'
            })
        } else {
            setSorting({ column: columnName, arrangement: 'asc' })
        }
    }

    function getPagination() {
        const buttons = [];
        const groupSize = 5;

        // No results → no pagination
        if (totalPage === 0) return null;

        // Case 1: If totalPage <= groupSize, just show all pages
        if (totalPage <= groupSize) {
            for (let i = 1; i <= totalPage; i++) {
                buttons.push(
                    <button
                        key={i}
                        onClick={() => setPage(i)}
                        className={page === i ? styles.activePage : styles.pageButton}
                    >
                        {i}
                    </button>
                );
            }
            return buttons;
        }

        // Case 2: totalPage > groupSize
        const currentGroup = Math.floor((page - 1) / groupSize);
        const startPage = currentGroup * groupSize + 1;
        const endPage = Math.min(startPage + groupSize - 1, totalPage);

        if (startPage > 1) {
            buttons.push(
                <button
                    key="prev"
                    onClick={() => setPage(startPage - 1)}
                    className={styles.pageButton}
                >
                    Prev
                </button>
            );
        }

        for (let i = startPage; i <= endPage; i++) {
            buttons.push(
                <button
                    key={i}
                    onClick={() => setPage(i)}
                    className={page === i ? styles.activePage : styles.pageButton}
                >
                    {i}
                </button>
            );
        }

        if (endPage < totalPage) {
            buttons.push(
                <button
                    key="next"
                    onClick={() => setPage(endPage + 1)}
                    className={styles.pageButton}
                >
                    Next
                </button>
            );
        }

        return buttons;
    }


    const handleStartDateChange = (e) => {
        dispatch(setSelectedDate(e.target.value))
        setPage(1)
    };

    const handleEndDateChange = (e) => {
        dispatch(setSelectedEndDate(e.target.value))
        setPage(1)
    };

    const resetStartEndDate = () => {
         dispatch(setSelectedDate(""))
         dispatch(setSelectedEndDate(""))
        setPage(1)
    }

    function formatDateDDMMYY(dateString) {
        if (!dateString) return "";
        const date = new Date(dateString);
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = String(date.getFullYear()).slice(-2);
        return `${day}/${month}/${year}`;
    }

    const handleFieldToggle = (e) => {
        const { value, checked } = e.target;
        setFilters((prevFields) =>
            checked ? [...prevFields, value] : prevFields.filter((field) => field !== value)
        );
    };

    const toggleFilters = () => {
        setShowFilters(prev => !prev)
    }

    function getStatusClassName(header, value) {
        if (header === 'status') {
            if (value === 'done') return styles.statusDone;
            if (value === 'pending') return styles.statusPending;
            if (value === 'cancelled') return styles.statusCancel;
            if (value === 'completed') return styles.statusCompleted;
            if (value === 'pending for training') return styles.statusInProgress;
        }
        return '';
    }

        function getConfirmationStatusClassName(header, value) {
            if (header === 'confirmation_status') {
                if (value === 'postponed') return styles.statusPostponed;
                if (value === 'waiting confirmation') return styles.statusWaiting;
                if (value === 'cancelled') return styles.statusCancelled;
                if (value === 'confirmed') return styles.statusConfirmed;
                if (value === 'waiting for date') return styles.statusWaitingDate;
            }
            return '';
        }

    // Decide which columns to show
    const displayedHeaders = filters.length > 0 ? filters : ticketHeader;

    const truncateWords = (text, maxWords) => {
        if (!text) return '';
      
        const wordRegex = /[^\s]+/g; // matches words, ignoring whitespace including newlines
        const words = text.match(wordRegex) || [];
      
        if (words.length <= maxWords) return text;
      
        // Now reconstruct string keeping original spacing (including \n)
        let count = 0;
        let truncated = '';
      
        for (const char of text) {
          if (/\S/.test(char)) {
            // Start of a word
            if (count === 0 || /\s/.test(truncated.slice(-1))) {
              count++;
            }
          }
          if (count > maxWords) break;
          truncated += char;
        }
      
        return truncated.trim() + '...more';
      };

    return (
        <div className={styles.ticketsContainer}>
            <div className={styles.mainContent}>
                <div className={styles.pageHeader}>
                    <h1>Confirmed Tickets</h1>
                    <button onClick={() => setOpenCreateModal(true)}>
                        Create Ticket
                    </button>
                </div>

                <Overview c_status={"confirmed"} start_date={startDate} end_date={endDate} />

                <div className={styles.filterButton}>
                    <button onClick={() => setStatus('')} className={status === '' ? styles.activeBtn : styles.filterBtn}>All</button>
                    <button onClick={() => setStatus('pending')} className={status === 'pending' ? styles.activeBtn : styles.filterBtn}>Pending</button>
                    <button onClick={() => setStatus('pending for training')} className={status === 'pending for training' ? styles.activeBtn : styles.filterBtn}>Pending for Training</button>
                    <button onClick={() => setStatus('done')} className={status === 'done' ? styles.activeBtn : styles.filterBtn}>Done</button>
                    <button onClick={() => setStatus('cancelled')} className={status === 'cancelled' ? styles.activeBtn : styles.filterBtn}>Cancelled</button>
                </div>

                <div className={styles.filtersSection}>
                    <div className={styles.dateFilters}>
                        <label htmlFor="startDate">From: </label>
                        <input
                            type="date"
                            id="startDate"
                            value={selectedDate}
                            max={selectedEndDate}
                            onChange={handleStartDateChange}
                            className={styles.dateInput}
                        />

                        <label htmlFor="endDate">To: </label>
                        <input
                            type="date"
                            id="endDate"
                            value={selectedEndDate}
                            onChange={handleEndDateChange}
                            min={selectedDate}
                            className={styles.dateInput}
                        />
                        <button type='button' onClick={resetStartEndDate} className={styles.resetBtn}>Reset</button>
                    </div>
                    <div className={styles.toggleFilters}>
                        <button
                            onClick={toggleFilters}
                            className={styles.toggleBtn}
                        >
                            {showFilters ? "Hide Filters" : "Show Filters"}
                        </button>
                    </div>
                </div>

                {showFilters && (
                    <div className={styles.fieldFilters}>
                        {ticketHeader?.filter(item => item !== "id").map(item => (
                            <div key={item} className={styles.fieldFilter}>
                                <label htmlFor={item}>{item}</label>
                                <input
                                    onChange={handleFieldToggle}
                                    type="checkbox"
                                    id={item}
                                    value={item}
                                    checked={filters.includes(item)}
                                    disable={item === "id" ? true : false}
                                />
                            </div>
                        ))}
                    </div>
                )}

                <div className={styles.tableContainer}>
                    <table className={styles.ticketsTable}>
                        <thead className={styles.tableHeader}>
                            <tr>
                                {displayedHeaders.map(header => (
                                    <th key={header} onClick={() => handleSort(header)} className={styles.headerCell}>
                                        {header}
                                    </th>
                                ))}
                                <th className={styles.headerCell}>Actions</th>
                            </tr>
                        </thead>
                        <tbody className={styles.tableBody}>
                            {tickets?.map(ticket => (
                                <tr key={ticket.id} className={styles.tableRow}>
                                    {displayedHeaders.map(header => (
                                        <td style={{ whiteSpace: 'pre-wrap' }} key={header} className={`${styles.tableCell} ${getStatusClassName(header, ticket[header])} `}>
                                            {(header === 'date' || header === 'end_date') ? formatDateDDMMYY(ticket[header]) : (header === 'description') ? truncateWords(ticket[header], 50) : (header === 'confirmation_status') ? <span className={`${getConfirmationStatusClassName(header, ticket[header])}`} >{ticket[header]}</span> : ticket[header]}
                                        </td>
                                    ))}
                                    <td className={styles.tableCellBtn}>
                                        <div className={styles.tableBtn}>
                                        <button className={styles.actionBtn} title='Quick Edit'><FaEdit /></button>
                                        <button onClick={() => navigate(`/dashboard/ticket/${ticket.id}`)} className={styles.actionBtn} title='See Details'><FaEye /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className={styles.pagination}>
                    {getPagination()}
                </div>
            </div>
            <Modal style={modalStyles} isOpen={openCreateModal} onRequestClose={() => setOpenCreateModal(false)} shouldCloseOnOverlayClick={false}>
                <button onClick={() => setOpenCreateModal(false)}>X</button>
                <AddTicket closeModal={() => setOpenCreateModal(false)} />
            </Modal>
        </div>
    )
}
