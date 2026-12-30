
import { useState, useEffect } from 'react';

function TablePaginationAPI() {
  // States
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 5;

  // API Integration
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await fetch(
          'https://jsonplaceholder.typicode.com/users'
        );

        if (!response.ok) {
          throw new Error('Failed to fetch users');
        }

        const data = await response.json();

        setUsers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  // Search Filter
  const filteredUsers = users.filter((user) => {
    return (
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase()) ||
      user.username.toLowerCase().includes(search.toLowerCase())
    );
  });

  // Pagination Logic
  const totalPages = Math.ceil(
    filteredUsers.length / recordsPerPage
  );

  const lastIndex = currentPage * recordsPerPage;
  const firstIndex = lastIndex - recordsPerPage;

  const currentRecords = filteredUsers.slice(
    firstIndex,
    lastIndex
  );

  // Search Handler
  const handleSearch = (e) => {
    setSearch(e.target.value);
    setCurrentPage(1);
  };

  // Pagination Handler
  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  // Loading State
  if (loading) {
    return <h2>Loading users...</h2>;
  }

  // Error State
  if (error) {
    return <h2>{error}</h2>;
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>

      <h2>User Management</h2>

      {/* Search Input */}
      <input
        type="text"
        placeholder="Search by name, email or username"
        value={search}
        onChange={handleSearch}
        style={{
          padding: '10px',
          width: '300px',
          marginBottom: '20px',
          border: '1px solid #ccc',
          borderRadius: '5px'
        }}
      />

      {/* User Table */}
      <table
        border="1"
        cellPadding="10"
        cellSpacing="0"
        width="100%"
        style={{ borderCollapse: 'collapse' }}
      >
        <thead>
          <tr style={{ backgroundColor: '#eeeeee' }}>
            <th>ID</th>
            <th>Name</th>
            <th>Username</th>
            <th>Email</th>
            <th>Phone</th>
          </tr>
        </thead>

        <tbody>
          {currentRecords.length > 0 ? (
            currentRecords.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.username}</td>
                <td>{user.email}</td>
                <td>{user.phone}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" style={{ textAlign: 'center' }}>
                No Records Found
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Total Records */}
      <p>
        Total Records: {filteredUsers.length}
      </p>

      {/* Pagination */}
      <div style={{ marginTop: '20px' }}>

        <button
          disabled={currentPage === 1}
          onClick={() => handlePageChange(currentPage - 1)}
        >
          Previous
        </button>

        {Array.from(
          { length: totalPages },
          (_, index) => index + 1
        ).map((page) => (
          <button
            key={page}
            onClick={() => handlePageChange(page)}
            style={{
              margin: '0 5px',
              padding: '5px 10px',
              cursor: 'pointer',
              backgroundColor:
                currentPage === page ? '#2563eb' : '#ffffff',
              color:
                currentPage === page ? '#ffffff' : '#000000',
              border: '1px solid #ccc',
              borderRadius: '4px'
            }}
          >
            {page}
          </button>
        ))}

        <button
          disabled={
            currentPage === totalPages || totalPages === 0
          }
          onClick={() => handlePageChange(currentPage + 1)}
        >
          Next
        </button>

      </div>

    </div>
  );
}

export default TablePaginationAPI;
