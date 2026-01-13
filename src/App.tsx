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
        <style>
          {`
            :root {
              --p-checkbox-active-background: #3b82f6;
              --p-checkbox-active-border-color: #3b82f6;
              --p-checkbox-icon-color: #ffffff;
            }
            
            /* Direct element targeting as backup */
            .p-checkbox .p-checkbox-box.p-highlight {
              background-color: #3b82f6 !important;
              border-color: #3b82f6 !important;
            }
            
            .p-checkbox .p-checkbox-box.p-highlight .p-checkbox-icon {
              color: white !important;
            }
            
            /* Target SVG if PrimeReact uses it */
            .p-checkbox .p-checkbox-box.p-highlight .p-checkbox-icon svg {
              fill: white !important;
            }
          `}
        </style>
        <DataTableComponent />
      </main>
    </div>
  );
}

export default App;