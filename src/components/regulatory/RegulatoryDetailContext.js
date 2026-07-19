import { createContext, useContext, useMemo, useState } from 'react';
import RegulatoryChangeTable from './RegulatoryChangeTable';
import RegulatoryDetailDrawer from './RegulatoryDetailDrawer';

const RegulatoryDetailContext = createContext(null);

export function RegulatoryDetailProvider({ children, changes = [] }) {
  const [selectedChange, setSelectedChange] = useState(null);
  const [tableTitle, setTableTitle] = useState(null);
  const value = useMemo(() => ({
    openDetail: (id) => setSelectedChange(changes.find((item) => item.id === id) || changes[0] || null),
    openTable: (title = 'Regulatory changes', ids) => {
      setTableTitle({ title, ids });
      setSelectedChange(null);
    },
  }), [changes]);

  const visibleChanges = tableTitle?.ids
    ? changes.filter((item) => tableTitle.ids.includes(item.id))
    : changes;

  return (
    <RegulatoryDetailContext.Provider value={value}>
      {children}
      {tableTitle && (
        <RegulatoryChangeTable
          title={tableTitle.title}
          changes={visibleChanges}
          onClose={() => setTableTitle(null)}
          onSelect={(id) => {
            setTableTitle(null);
            value.openDetail(id);
          }}
        />
      )}
      {selectedChange && <RegulatoryDetailDrawer change={selectedChange} onClose={() => setSelectedChange(null)} />}
    </RegulatoryDetailContext.Provider>
  );
}

export function useRegulatoryDetails() {
  const context = useContext(RegulatoryDetailContext);
  if (!context) throw new Error('useRegulatoryDetails must be used inside RegulatoryDetailProvider');
  return context;
}
