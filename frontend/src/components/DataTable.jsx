import React from 'react';

function DataTable({ data }) {
  if (!data || !Array.isArray(data) || data.length === 0) return <p>No records found.</p>;
  if (!data[0] || typeof data[0] !== 'object') return <p>No records found.</p>;


  // Extract column headers dynamically
  const headers = Object.keys(data[0]);

  return (
    <div style={{ overflowX: 'auto', maxHeight: '70vh', overflowY: 'auto' }}>
      <table className="data-table">
        <thead>
          <tr>
            {headers.map((header) => (
              <th key={header}>{header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr key={index}>
              {headers.map((header) => (
                <td key={header}>{row[header]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default DataTable;