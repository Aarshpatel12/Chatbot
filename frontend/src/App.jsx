import React, { useState } from 'react';
import './App.css';
import Sidebar from './components/Sidebar';
import ChatInterface from './components/ChatInterface';
import DataTable from './components/DataTable';

function App() {
  const [activeView, setActiveView] = useState('chat');
  const [tableData, setTableData] = useState(null);
  const [activeSheet, setActiveSheet] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSelectChat = () => {
    setActiveView('chat');
    setTableData(null);
    setActiveSheet(null);
    setError(null);
  };

  const handleSelectSheet = async (sheet) => {
    setActiveView('table');
    setActiveSheet(sheet);
    setTableData(null);
    setError(null);
    setIsLoading(true);
    try {
      const response = await fetch(`http://localhost:8000/api/sheet/${encodeURIComponent(sheet.name)}`);
      if (!response.ok) throw new Error(`Server error: ${response.status}`);
      const data = await response.json();
      setTableData(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to fetch sheet data", err);
      setError(err.message);
      setTableData([]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app-container">
      <Sidebar onSelectChat={handleSelectChat} onSelectSheet={handleSelectSheet} />

      <div className="main-content">
        {isLoading ? (
          <h2>Loading latest data from Google Sheets...</h2>
        ) : error ? (
          <div style={{ color: 'red', padding: '20px' }}>
            <h3>Error loading data</h3>
            <p>{error}</p>
          </div>
        ) : activeView === 'chat' ? (
          <ChatInterface />
        ) : (
          <div>
            <h2>{activeSheet?.name}</h2>
            <DataTable data={tableData} />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;