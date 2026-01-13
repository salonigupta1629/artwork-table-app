import React, { useState, useEffect } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Paginator } from 'primereact/paginator';
import { Checkbox } from 'primereact/checkbox';
import axios from 'axios';

// Define interfaces directly if imports aren't working
interface Artwork {
  id: number;
  title: string;
  place_of_origin: string;
  artist_display: string;
  inscriptions: string;
  date_start: number;
  date_end: number;
}

interface ApiResponse {
  data: Artwork[];
  pagination: {
    current_page: number;
    total_pages: number;
    total: number;
  };
}

interface ArtworkWithSelection extends Artwork {
  isSelected?: boolean;
}

const DataTableComponent: React.FC = () => {
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [totalRecords, setTotalRecords] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage] = useState(12);
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
  
  // Fetch data when page changes
  const fetchData = async (page: number) => {
    try {
      const response = await axios.get<ApiResponse>(
        `https://api.artic.edu/api/v1/artworks?page=${page}&limit=${rowsPerPage}`
      );
      setArtworks(response.data.data);
      setTotalRecords(response.data.pagination.total);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  useEffect(() => {
    fetchData(currentPage);
  }, [currentPage]);

  // Handle individual row selection
  const onRowSelect = (e: any) => {
    const artworkId = e.data.id;
    const newSelectedIds = new Set(selectedIds);
    
    if (e.checked) {
      newSelectedIds.add(artworkId);
    } else {
      newSelectedIds.delete(artworkId);
    }
    
    setSelectedIds(newSelectedIds);
  };

  // Handle "select all" on current page
  const onSelectAllChange = (e: any) => {
    const newSelectedIds = new Set(selectedIds);
    
    if (e.checked) {
      artworks.forEach(artwork => {
        newSelectedIds.add(artwork.id);
      });
    } else {
      artworks.forEach(artwork => {
        newSelectedIds.delete(artwork.id);
      });
    }
    
    setSelectedIds(newSelectedIds);
  };

  // Check if all rows on current page are selected
  const isAllSelected = artworks.length > 0 && 
    artworks.every(artwork => selectedIds.has(artwork.id));

  // Check if a specific row is selected
  const isRowSelected = (artwork: Artwork) => {
    return selectedIds.has(artwork.id);
  };

  // Page change handler
  const onPageChange = (e: any) => {
    setCurrentPage(e.page + 1);
  };

  return (
    <div className="data-table-container">
      <DataTable 
        value={artworks} 
        selectionMode="checkbox"
        selection={Array.from(selectedIds)}
        onSelectionChange={(e) => {
          // Convert array of ids to Set
          const ids = new Set(e.value as number[]);
          setSelectedIds(ids);
        }}
        dataKey="id"
      >
        <Column 
          selectionMode="multiple" 
          header={
            <Checkbox 
              onChange={onSelectAllChange} 
              checked={isAllSelected}
            />
          }
        />
        <Column field="title" header="Title" />
        <Column field="place_of_origin" header="Place of Origin" />
        <Column field="artist_display" header="Artist" />
        <Column field="inscriptions" header="Inscriptions" />
        <Column field="date_start" header="Start Date" />
        <Column field="date_end" header="End Date" />
      </DataTable>
      
      <Paginator
        first={(currentPage - 1) * rowsPerPage}
        rows={rowsPerPage}
        totalRecords={totalRecords}
        onPageChange={onPageChange}
        template="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport"
      />
      
      <div style={{ marginTop: '20px' }}>
        <p>Selected rows: {selectedIds.size}</p>
      </div>
    </div>
  );
};

export default DataTableComponent;