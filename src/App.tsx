import React from 'react';
import 'primereact/resources/themes/lara-light-blue/theme.css';  // Updated theme
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';
import './App.css';
import DataTableComponent from './components/DataTableComponent';

function App() {
  return (
    <div className="App">
      <header style={{ textAlign: 'center', padding: '20px' }}>
        <h1>Art Institute of Chicago - Artworks</h1>
      </header>
      <main style={{ padding: '20px' }}>
        <DataTableComponent />
      </main>
    </div>
  );
}

export default App;