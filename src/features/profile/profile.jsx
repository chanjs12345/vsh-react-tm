import React from 'react'
import { useGetTicketsQuery, selectAllTickets } from '../../app/apiSlices/ticketApiSlices'
import { useSelector } from 'react-redux'
import styles from '../../css/profile.module.css'
import LeftDiv from './leftDiv'
import { useEffect } from 'react'


export const Profile = () => {

  const [page, setPage] = React.useState(1);
  const [sorting, setSorting] = React.useState({ column: 'status', arrangement: 'asc' });
  const [filters, setFilters] = React.useState(['id', 'date', 'task_type', 'confirmation_status', 'status'])
  const filtered = filters?.join(',')
  const [showFilters, setShowFilters] = React.useState(false);
  const [startDate, setStartDate]=  React.useState('');
  const [endDate, setEndDate]=  React.useState('');
  const [status, setStatus]=  React.useState('');

  const { data: allData } = useGetTicketsQuery({ page: 1, limit: 'none', sort: `id:asc`, fields: 'id,status' }) //fetch - pass the argument inside the object

  const { data: OneTicket } = useGetTicketsQuery({ page: 1, limit: 1, sort: `id:asc` }) //fetch - pass the argument inside the object

  const { data, isLoading, isSuccess } = useGetTicketsQuery({ page, limit: 10, sort: `${sorting.column}:${sorting.arrangement}`, fields: filtered, date_gte:`${startDate}`, date_lte:`${endDate}`, status:`${status}` }, { refetchOnMountOrArgChange: true }) //fetch - pass the argument inside the object

  const ticketHeader = OneTicket?.entities[1] ? Object.keys(OneTicket?.entities[1]) : []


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
    if (totalPage < page) {
      setPage(totalPage)
    }
  }, [totalPage, page])

  console.log(totalPage)
  console.log(meta)
  console.log(tickets)



  function getPagination() {
    const array = [];
    for (let i = 1; i <= totalPage; i++) {
      array.push(
        <button
          key={i}
          onClick={() => setPage(i)}
          className={page === i ? styles.activePageBtn : ''}
        >
          {i}
        </button>
      );
    }
    return array;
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
      if (value === 'done') return styles['status-confirmed'];
      if (value === 'pending') return styles['status-pending'];
      if (value === 'cancelled') return styles['status-cancelled'];
    }
    return '';
  }


  return (
    <div className={styles.profileDiv}>
      <LeftDiv />

      <div className={styles.rightDiv}>
        <div className={styles.header}>
          <p>Task Overview</p>
        </div>

        <div className={styles.overview}>

          <div className={styles.totalTask}>
            <h4>{allData?.meta?.total}</h4>
            <p>Total Task</p>
          </div>

          <div className={styles.pending}>
            <h4>{ticketsAll?.filter(ticket => ticket.status === "Pending").length ?? 0}</h4>
            <p>Pending</p>
          </div>

          <div className={styles.ongoing}>
            <h4>{ticketsAll?.filter(ticket => ticket.status === "pending for training").length ?? 0}</h4>
            <p>Pending for Training</p>
          </div>

          <div className={styles.done}>
            <h4>{ticketsAll?.filter(ticket => ticket.status === "Completed").length ?? 0}</h4>
            <p>Done</p>
          </div>

          <div className={styles.cancelled}>
            <h4>{ticketsAll?.filter(ticket => ticket.status === "Cancelled").length ?? 0}</h4>
            <p>Cancelled</p>
          </div>

        </div>


        <div className={styles.filter_buttons}>
          <button onClick={()=> setStatus('')}>All</button>
          <button onClick={()=> setStatus('pending')}>Pending</button>
          <button onClick={()=> setStatus('pending for training')}>Pending for Training</button>
          <button onClick={()=> setStatus('done')}>Done</button>
          <button onClick={()=> setStatus('cancelled')}>Cancelled</button>
        </div>

        <div className={styles.filter}>
          <div className={styles.dropdown}>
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
              <button type='button' onClick={resetStartEndDate}>Reset</button>
            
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
            {ticketHeader?.map(item => (
              <div key={item} className={styles.filterDiv}>
                <label htmlFor={item}>{item}</label>
                <input
                  onChange={handleFieldToggle}
                  type="checkbox"
                  name={item}
                  id={item}
                  value={item}
                  checked={filters?.includes(item)}
                  disabled={filters.length >= 5 && !filters.includes(item)}
                  title={filters.length >= 5 && !filters.includes(item) ? "You can only select up to 5 filters" : ""}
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
                  <th key={header} onClick={() => handleSort(header)}>{header}</th>
                ))}
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {tickets?.map(ticket => (
                <tr key={ticket.id}>
                  {Object.keys(ticket).map(header => (
                    <td className={getClassName(header, ticket[header])}>{(header === 'date' || header === 'end_date') ?
                      formatDateDDMMYY(ticket[header]) :
                      ticket[header]
                    }</td>
                  ))}
                  <td><button>View Action</button></td>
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
