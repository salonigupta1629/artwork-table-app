import React from 'react';
import 'primereact/resources/themes/lara-light-blue/theme.css';  
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';
import './App.css';
import DataTableComponent from './components/DataTableComponent';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Art Institute of Chicago - Artworks</h1>
      </header>
      <main>
        <DataTableComponent />
      </main>
    </div>
  );
}

export default App;