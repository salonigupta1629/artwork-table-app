import React, { useState } from 'react';
import { Dialog } from 'primereact/dialog';
import { InputNumber } from 'primereact/inputnumber';
import { Button } from 'primereact/button';

interface CustomSelectionPanelProps {
  visible: boolean;
  onHide: () => void;
  onSelect: (count: number) => void;
}

const CustomSelectionPanel: React.FC<CustomSelectionPanelProps> = ({
  visible,
  onHide,
  onSelect
}) => {
  const [count, setCount] = useState<number>(0);

  const handleSelect = () => {
    if (count > 0) {
      onSelect(count);
      setCount(0);
      onHide();
    }
  };

  return (
    <Dialog
      header="Custom Row Selection"
      visible={visible}
      style={{ width: '400px' }}
      onHide={onHide}
    >
      <div className="p-fluid">
        <label htmlFor="count">Number of rows to select:</label>
        <InputNumber
          id="count"
          value={count}
          onValueChange={(e) => setCount(e.value || 0)}
          min={0}
          showButtons
        />
        
        <Button
          label="Select"
          onClick={handleSelect}
          className="p-mt-2"
        />
      </div>
    </Dialog>
  );
};

export default CustomSelectionPanel;