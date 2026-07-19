import { useRegulatoryDetails } from '../regulatory/RegulatoryDetailContext';

const columns = [
  { label: 'To Review', statuses: ['to_review'] },
  { label: 'In Progress', statuses: ['in_progress'] },
  { label: 'Completed', statuses: ['completed'] },
];

function formatDueDate(date) {
  return date ? new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(new Date(date)) : 'No due date';
}

function ComplianceTaskBoard({ tasks = [] }) {
  const { openTable } = useRegulatoryDetails();

  return (
    <div className="glass-card">
      <div className="card-header">
        <span className="card-title">Compliance Task Board</span>
      </div>
      <div className="card-body">
        <div className="task-board">
          {columns.map((column) => (
            <div key={column.label} className="task-column">
              <div className="task-column-header">{column.label}</div>
              {tasks.filter((task) => column.statuses.includes(task.status)).map((task) => (
                <button type="button" key={task.id} className="task-card" onClick={() => openTable(`Tasks: ${column.label}`)}>
                  <div className="task-title">{task.title}</div>
                  <div className="task-meta">
                    {task.department} · Due: {formatDueDate(task.due_at)}
                  </div>
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ComplianceTaskBoard;
