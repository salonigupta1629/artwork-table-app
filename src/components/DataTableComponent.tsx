import React, { useState, useEffect } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Paginator } from 'primereact/paginator';
import { Dialog } from 'primereact/dialog';
import { InputNumber } from 'primereact/inputnumber';
import axios from 'axios';
import './DataTableComponent.css';

interface Artwork {
  id: number;
  title: string;
  place_of_origin: string | null;
  artist_display: string | null;
  inscriptions: string | null;
  date_start: number | null;
  date_end: number | null;
}

const DataTableComponent: React.FC = () => {
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [totalRecords, setTotalRecords] = useState<number>(0);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [rowsPerPage] = useState<number>(12);
  const [selectedArtworks, setSelectedArtworks] = useState<Artwork[]>([]);
  const [showOverlay, setShowOverlay] = useState<boolean>(false);
  const [selectCount, setSelectCount] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);

  const fetchData = async (page: number) => {
    setLoading(true);
    try {
      const response = await axios.get(
        `https://api.artic.edu/api/v1/artworks?page=${page}&limit=${rowsPerPage}`
      );
     
      const apiData = response.data.data;
      const mappedArtworks: Artwork[] = apiData.map((item: any) => ({
        id: item.id,
        title: item.title || 'Untitled',
        place_of_origin: item.place_of_origin || '',
        artist_display: item.artist_display || '',
        inscriptions: item.inscriptions || 'N/A',
        date_start: item.date_start || null,
        date_end: item.date_end || null,
      }));
      setArtworks(mappedArtworks);
      setTotalRecords(response.data.pagination.total);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData(currentPage);
  }, []);

  const onPageChange = (event: any) => {
    const newPage = event.page + 1;
    setCurrentPage(newPage);
    fetchData(newPage);
  };

  const handleCustomSelection = () => {
    if (selectCount <= 0) {
      alert('Please enter a valid number');
      return;
    }

    const newSelected = [...selectedArtworks];
    let selected = 0;

    for (const artwork of artworks) {
      if (selected < selectCount && !newSelected.find(a => a.id === artwork.id)) {
        newSelected.push(artwork);
        selected++;
      }
    }

    setSelectedArtworks(newSelected);
    setShowOverlay(false);
    setSelectCount(0);
  };

  const inscriptionsTemplate = (rowData: Artwork) => {
    return rowData.inscriptions || 'N/A';
  };

  const renderDialogHeader = () => {
    return (
      <div className="dialog-header-custom">
        <span className="dialog-title">Select Multiple Rows</span>
        <button
          className="dialog-close-btn"
          onClick={() => {
            setShowOverlay(false);
            setSelectCount(0);
          }}
          aria-label="Close"
        >
          ×
        </button>
      </div>
    );
  };

  return (
    <div className="table-container">
      <div className="card">
        <DataTable
          value={artworks}
          selection={selectedArtworks}
          onSelectionChange={(e) => setSelectedArtworks(e.value as Artwork[])}
          loading={loading}
          size="small"
          stripedRows
          responsiveLayout="scroll"
          className="custom-datatable"
          selectionMode="multiple"
          dataKey="id"
          // ADD THE pt PROP RIGHT HERE - between dataKey and >
          pt={{
            checkbox: {
              root: {
                style: {
                  '--p-checkbox-active-background': '#3b82f6',
                  '--p-checkbox-active-border-color': '#3b82f6',
                  '--p-checkbox-icon-color': '#ffffff'
                }
              }
            }
          }}
        >
          <Column 
            selectionMode="multiple" 
            headerStyle={{ width: '3em' }}
            style={{ width: '3em', textAlign: 'center' }}
          />
          <Column field="title" header="TITLE" sortable className="p-column-title" />
          <Column field="place_of_origin" header="PLACE OF ORIGIN" sortable className="p-column-place_of_origin" />
          <Column field="artist_display" header="ARTIST" sortable className="p-column-artist_display" />
          <Column
            field="inscriptions"
            header="INSCRIPTIONS"
            body={inscriptionsTemplate}
            className="p-column-inscriptions"
          />
          <Column field="date_start" header="START DATE" sortable className="p-column-date_start" />
          <Column field="date_end" header="END DATE" sortable className="p-column-date_end" />
        </DataTable>

        <div className="selection-info-bar">
          <span className="selected-count">Selected: {selectedArtworks.length} rows</span>
          <button
            className="select-multiple-btn"
            onClick={() => setShowOverlay(true)}
          >
            Select Multiple Rows
          </button>
        </div>

        <div className="custom-paginator">
          <Paginator
            first={(currentPage - 1) * rowsPerPage}
            rows={rowsPerPage}
            totalRecords={totalRecords}
            onPageChange={onPageChange}
            template="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport"
            currentPageReportTemplate="Showing {first} to {last} of {totalRecords} entries"
            className="pagination-component"
          />
        </div>
      </div>

      <Dialog
        header={renderDialogHeader}
        visible={showOverlay}
        style={{ width: '500px' }}
        onHide={() => {
          setShowOverlay(false);
          setSelectCount(0);
        }}
        className="custom-selection-dialog"
        draggable={false}
        resizable={false}
        dismissableMask={true}
      >
        <div className="dialog-content">
          <p className="dialog-description">
            Enter number of rows to select across all pages
          </p>
          <div className="selection-input-section">
            <div className="input-with-buttons">
              <InputNumber
                value={selectCount}
                onValueChange={(e) => setSelectCount(e.value || 0)}
                min={0}
                max={100000}
                showButtons
                buttonLayout="horizontal"
                incrementButtonIcon="pi pi-plus"
                decrementButtonIcon="pi pi-minus"
                className="selection-input"
                inputStyle={{
                  textAlign: 'center',
                  width: '120px',
                  fontWeight: '600'
                }}
              />
              <button
                className="select-confirm-btn"
                onClick={handleCustomSelection}
                disabled={selectCount <= 0}
              >
                Select
              </button>
            </div>
          </div>
        </div>
      </Dialog>
    </div>
  );
};

export default DataTableComponent;