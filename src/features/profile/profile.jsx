import React from 'react'
import { useGetTicketsQuery, selectAllTickets } from '../../app/apiSlices/ticketApiSlices'
import { useSelector } from 'react-redux'
import styles from '../../css/profile.module.css'
import LeftDiv from './leftDiv'
import { useEffect } from 'react'
import Overview from './overview'
import { FaCommentDots, FaEdit, FaEye } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'

export const Profile = () => {

  const [page, setPage] = React.useState(1);
  const [sorting, setSorting] = React.useState({ column: 'status', arrangement: 'asc' });
  const [filters, setFilters] = React.useState(['id', 'date', 'task_type', 'confirmation_status', 'status'])
  const filtered = filters?.join(',')
  const [showFilters, setShowFilters] = React.useState(false);
  const [startDate, setStartDate] = React.useState('');
  const [endDate, setEndDate] = React.useState('');
  const [status, setStatus] = React.useState('');

  const { data: allData } = useGetTicketsQuery({ page: 1, limit: 'none', sort: `id:asc`, fields: 'id,status' }) //fetch - pass the argument inside the object

  const { data: OneTicket } = useGetTicketsQuery({ page: 1, limit: 1, sort: `id:asc` }) //fetch - pass the argument inside the object

  const { data, isLoading, isSuccess } = useGetTicketsQuery({ page, limit: 10, sort: `${sorting.column}:${sorting.arrangement}`, fields: filtered, date_gte: `${startDate}`, date_lte: `${endDate}`, status: `${status}` }, { refetchOnMountOrArgChange: true }) //fetch - pass the argument inside the object

  const ticketHeader = OneTicket?.entities[1] ? Object.keys(OneTicket?.entities[1]) : []

  const navigate = useNavigate()
  //fx it well 
  function handleSort(columnName) {
    //if your column name same
    if (sorting.column === columnName && sorting.arrangement === 'asc') {
      setSorting({
        column: columnName,
        arrangement: 'desc'
      })
    } else if (sorting.column === columnName && sorting.arrangement === 'desc') {
      setSorting({
        column: columnName,
        arrangement: 'asc'
      })
    }

    //if your column name different
    setSorting(prev => ({
      ...prev,
      column: columnName
    }))

  }

  const ticketsAll = allData?.ids.map(id => allData.entities[id] || [])

  const tickets = data?.ids.map(id => data.entities[id] || [])

  const meta = data?.meta
  //tickets here return array of tickets  
  const totalPage = data?.meta?.totalPages


  useEffect(() => {
    if (totalPage === 0) {
      setPage(1);
    } else if (page > totalPage) {
      setPage(1);
    }
  }, [totalPage]);

  console.log(totalPage)
  console.log(meta)
  console.log(tickets)



  function getPagination() {
    const buttons = [];
    const groupSize = 5;

    if (totalPage === 0) return null;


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
    const newStartDate = e.target.value
    setStartDate(newStartDate)
    setPage(1)
  };

  const handleEndDateChange = (e) => {
    const newEndDate = e.target.value
    setEndDate(newEndDate)
    setPage(1)
  };

  const resetStartEndDate = () => {
    setStartDate("")
    setEndDate("")
    setPage(1)
  }

  function formatDateDDMMYY(dateString) {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are zero-based
    const year = String(date.getFullYear()).slice(-2); // Get last two digits

    return `${day}/${month}/${year}`;
  }

  const handleFieldToggle = (e) => {
    const { value, checked } = e.target;
    setFilters((prevFields) => checked ? [...prevFields, value] : prevFields.filter((field) => field !== value));
  };

  const toggleFilters = () => {
    setShowFilters(prev => !prev)
  }

  function getClassName(header, value) {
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


  return (
    <div className={styles.profileDiv}>
      <LeftDiv />

      <div className={styles.rightDiv}>
        {/* <div className={styles.header}>
          <p>Task Overview</p>
        </div> */}

        <Overview />


        <div className={styles.filter_buttons}>
          <button onClick={() => setStatus('')} className={status === '' ? styles.activeBtn : styles.filterBtn}>All</button>
          <button onClick={() => setStatus('pending')} className={status === 'pending' ? styles.activeBtn : styles.filterBtn}>Pending</button>
          <button onClick={() => setStatus('pending for training')} className={status === 'pending for training' ? styles.activeBtn : styles.filterBtn}>Pending for Training</button>
          <button onClick={() => setStatus('done')} className={status === 'done' ? styles.activeBtn : styles.filterBtn}>Done</button>
          <button onClick={() => setStatus('cancelled')} className={status === 'cancelled' ? styles.activeBtn : styles.filterBtn}>Cancelled</button>
        </div>

        <div className={styles.filter}>
          <div className={styles.datefilter}>
            <label htmlFor="startDate">From: </label>
            <input
              type="date"
              id="startDate"
              name="startDate"
              value={startDate}
              onChange={handleStartDateChange}
              className={styles.dateInput}
            />
            <label htmlFor="endDate">To: </label>
            <input
              type="date"
              id="endDate"
              name="endDate"
              value={endDate}
              onChange={handleEndDateChange}
              min={startDate}
              className={styles.dateInput}
            />
            <button type='button' title='Reset Date Filter' onClick={resetStartEndDate}>Reset</button>

          </div>
          {/* <button>Filter</button> */}
          <div className={styles.filterButton}>
            <button className={styles.filterButton}
              onClick={toggleFilters}
              title='Maximum 5 Filters'
            >
              {showFilters ? "Hide Filters" : "Show Filters"}
            </button>
          </div>
        </div>


        {showFilters && (
          <>
            {ticketHeader?.filter(item => item !== 'id').map(item => (
              <div key={item} className={styles.filterDiv}>
                <label htmlFor={item}>{item}</label>
                <input
                  onChange={handleFieldToggle}
                  type="checkbox"
                  name={item}
                  id={item}
                  value={item}
                  checked={filters?.includes(item)}
                />
              </div>
            ))}
          </>
        )}


        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                {filters.map(header => (
                  <th title={`Sort by ${header}`} key={header} onClick={() => handleSort(header)}>{header}</th>
                ))}
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {tickets?.map(ticket => (
                <tr key={ticket.id}>
                  {Object.keys(ticket).map(header => (
                    <td style={{ whiteSpace: 'pre-wrap' }} key={header} className={`${styles.tableCell} ${getClassName(header, ticket[header])} `}>
                      {(header === 'date' || header === 'end_date') ? formatDateDDMMYY(ticket[header]) : (header === 'description') ? truncateWords(ticket[header], 50) : (header === 'confirmation_status') ? <span className={`${getConfirmationStatusClassName(header, ticket[header])}`} >{ticket[header]}</span> : ticket[header]}
                    </td>
                  ))}
                  <td>
                    <button className={styles.actionBtn} title='Quick Edit'><FaEdit /></button>
                    <button onClick={() => navigate(`/dashboard/ticket/${ticket.id}`)} className={styles.actionBtn} title='See Details'><FaEye /></button>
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
    </div>

  )
}
