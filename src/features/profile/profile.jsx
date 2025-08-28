import React from 'react'
import { useGetTicketsQuery, selectAllTickets } from '../../app/apiSlices/ticketApiSlices'
import { useSelector } from 'react-redux'
import styles from '../../css/profile.module.css'
import LeftDiv from './leftDiv'
import { useEffect } from 'react'


export const Profile = () => {

  const [page, setPage] = React.useState(1);
  const [sorting, setSorting] = React.useState({ column: 'status', arrangement: 'asc' });
  const [filters, setFilters] = React.useState(['id', 'date', 'task_type', 'status', 'confirmation_status'])
  const filtered = filters?.join(',')
  const [showFilters, setShowFilters] = React.useState(false);

  const { data: allData } = useGetTicketsQuery({ page: 1, limit: 'none', sort: `id:asc`, fields: 'id,status' }) //fetch - pass the argument inside the object

  const { data: OneTicket } = useGetTicketsQuery({ page: 1, limit: 1, sort: `id:asc` }) //fetch - pass the argument inside the object

  const { data, isLoading, isSuccess } = useGetTicketsQuery({ page, limit: 10, sort: `${sorting.column}:${sorting.arrangement}`, fields: filtered }, { refetchOnMountOrArgChange: true }) //fetch - pass the argument inside the object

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

  return (
    <div className={styles.profileDiv}>
      <LeftDiv />

      <div className={styles.rightDiv}>
        <div className={styles.header}>
          <p>Task Overview</p>
        </div>

        <div className={styles.overview}>

          <div className={styles.totalTask}>
            <h4>{data?.meta?.total}</h4>
            <p>Total Task</p>
          </div>

          <div className={styles.pending}>
            <h4>{ticketsAll?.filter(ticket => ticket.status === "Pending").length ?? 0}</h4>
            <p>Pending</p>
          </div>

          <div className={styles.ongoing}>
            <h4>{ticketsAll?.filter(ticket => ticket.status === "In Progress").length ?? 0}</h4>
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
          <button>All</button>
          <button>Pending</button>
          <button>Pending for Training</button>
          <button>Ongoing</button>
          <button>Done</button>
          <button>Cancelled</button>
        </div>

        <div className={styles.filter}>
          <div className={styles.dropdown}>
            <label htmlFor="month">Month: </label>
            <select name="month" id="month" className={styles.month}>
              <option value="all">All</option>
              <option value="january">January</option>
              <option value="february">February</option>
              <option value="march">March</option>
              <option value="april">April</option>
              <option value="may">May</option>
              <option value="june">June</option>
              <option value="july">July</option>
              <option value="august">August</option>
              <option value="september">September</option>
              <option value="october">October</option>
              <option value="november">November</option>
              <option value="december">December</option>
            </select>

            <label htmlFor="year">Year: </label>
            <select name="year" id="year">
              <option value="all">All</option>
              <option value="2025">2025</option>
              <option value="2024">2024</option>
              <option value="2023">2023</option>
              <option value="2022">2022</option>
              <option value="2021">2021</option>
            </select>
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
                  <th onClick={() => handleSort(header)}>{header}</th>
                ))}
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {tickets?.map(ticket => (
                <tr key={ticket.id}>
                  {Object.keys(ticket).map(header => (
                    <td>{(header === 'date' || header === 'end_date') ?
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
