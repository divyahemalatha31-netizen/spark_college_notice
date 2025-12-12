import React from 'react';
import { FiCalendar, FiEdit, FiTrash2, FiDownload, FiTag } from 'react-icons/fi';
import SparkButton from '../SparkButton/SparkButton';
import './NoticeCard.css';

const NoticeCard = ({ notice, onEdit, onDelete, isAdmin = false }) => {
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getCategoryColor = (category) => {
    const colors = {
      Academic: '#ff6b35',
      Events: '#00d4ff',
      Exams: '#ff006e',
      Placements: '#06ffa5',
      Sports: '#ffd700',
      Cultural: '#9d4edd',
      General: '#f7931e'
    };
    return colors[category] || '#ff6b35';
  };

  const getPriorityClass = (priority) => {
    return `priority-${priority.toLowerCase()}`;
  };

  return (
    <div className="notice-card fade-in">
      <div className="notice-card__header">
        <div className="notice-card__category" style={{ borderColor: getCategoryColor(notice.category) }}>
          <FiTag style={{ color: getCategoryColor(notice.category) }} />
          <span style={{ color: getCategoryColor(notice.category) }}>{notice.category}</span>
        </div>
        <div className={`notice-card__priority ${getPriorityClass(notice.priority)}`}>
          {notice.priority}
        </div>
      </div>

      <h3 className="notice-card__title">{notice.title}</h3>
      <p className="notice-card__description">{notice.description}</p>

      <div className="notice-card__footer">
        <div className="notice-card__date">
          <FiCalendar />
          <span>{formatDate(notice.date)}</span>
        </div>

        <div className="notice-card__actions">
          {notice.fileName && (
            <a href={notice.filePath} download className="notice-card__download">
              <FiDownload />
            </a>
          )}
          
          {isAdmin && (
            <>
              <button onClick={() => onEdit(notice)} className="notice-card__edit">
                <FiEdit />
              </button>
              <button onClick={() => onDelete(notice._id)} className="notice-card__delete">
                <FiTrash2 />
              </button>
            </>
          )}
        </div>
      </div>

      <div className="notice-card__shine"></div>
    </div>
  );
};

export default NoticeCard;
