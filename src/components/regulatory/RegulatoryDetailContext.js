import { createContext, useContext, useMemo, useState } from 'react';
import { regulatoryChangeDetails } from '../../data/mockDashboardData';
import RegulatoryChangeTable from './RegulatoryChangeTable';
import RegulatoryDetailDrawer from './RegulatoryDetailDrawer';

const RegulatoryDetailContext = createContext(null);

export function RegulatoryDetailProvider({ children }) {
  const [selectedChange, setSelectedChange] = useState(null);
  const [tableTitle, setTableTitle] = useState(null);
  const value = useMemo(() => ({
    openDetail: (id) => setSelectedChange(regulatoryChangeDetails.find((item) => item.id === id) || regulatoryChangeDetails[0]),
    openTable: (title = 'Regulatory changes', ids) => {
      setTableTitle({ title, ids });
      setSelectedChange(null);
    },
  }), []);

  const visibleChanges = tableTitle?.ids
    ? regulatoryChangeDetails.filter((item) => tableTitle.ids.includes(item.id))
    : regulatoryChangeDetails;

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
