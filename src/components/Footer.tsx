import React from 'react';
import type{ FilterType } from '../types/todo';

interface FooterProps {
  activeTodosCount: number;
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  onClearCompleted: () => void;
}

const Footer: React.FC<FooterProps> = ({
  activeTodosCount,
  currentFilter,
  onFilterChange,
  onClearCompleted,
}) => {
  return (
    <div className="footer">
      <div className="container">
        <div className="todo-footer">
          <span className="items-left">
            {activeTodosCount} item{activeTodosCount !== 1 ? 's' : ''} left
          </span>
          <div className="filters">
            <button
              className={`filter-btn ${currentFilter === 'all' ? 'active' : ''}`}
              onClick={() => onFilterChange('all')}
            >
              All
            </button>
            <button
              className={`filter-btn ${currentFilter === 'active' ? 'active' : ''}`}
              onClick={() => onFilterChange('active')}
            >
              Active
            </button>
            <button
              className={`filter-btn ${currentFilter === 'completed' ? 'active' : ''}`}
              onClick={() => onFilterChange('completed')}
            >
              Completed
            </button>
          </div>
          <button className="clear-btn" onClick={onClearCompleted}>
            Clear Completed
          </button>
        </div>
      </div>
    </div>
  );
};

export default Footer;