import { taskBoardData } from '../../data/mockDashboardData';
import { useRegulatoryDetails } from '../regulatory/RegulatoryDetailContext';

function ComplianceTaskBoard() {
  const columns = Object.keys(taskBoardData);
  const { openTable } = useRegulatoryDetails();

  return (
    <div className="glass-card">
      <div className="card-header">
        <span className="card-title">Compliance Task Board</span>
      </div>
      <div className="card-body">
        <div className="task-board">
          {columns.map((column) => (
            <div key={column} className="task-column">
              <div className="task-column-header">{column}</div>
              {taskBoardData[column].map((task) => (
                <button type="button" key={task.id} className="task-card" onClick={() => openTable(`Tasks: ${column}`)}>
                  <div className="task-title">{task.title}</div>
                  <div className="task-meta">
                    {task.dept} · Due: {task.due}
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
