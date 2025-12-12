import React, { useState, useEffect } from 'react';
import { FiSearch, FiFilter } from 'react-icons/fi';
import NoticeCard from '../NoticeCard/NoticeCard';
import { getAllNotices, deleteNotice } from '../../services/api';
import { toast } from 'react-toastify';
import './NoticeBoard.css';

const NoticeBoard = ({ isAdmin, onEditNotice, refreshTrigger }) => {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedPriority, setSelectedPriority] = useState('All');

  const categories = ['All', 'Academic', 'Events', 'Exams', 'Placements', 'Sports', 'Cultural', 'General'];
  const priorities = ['All', 'Low', 'Medium', 'High'];

  useEffect(() => {
    fetchNotices();
  }, [refreshTrigger]);

  useEffect(() => {
    const delaySearch = setTimeout(() => {
      fetchNotices();
    }, 500);

    return () => clearTimeout(delaySearch);
  }, [searchTerm, selectedCategory, selectedPriority]);

  const fetchNotices = async () => {
    try {
      setLoading(true);
      const data = await getAllNotices({
        search: searchTerm,
        category: selectedCategory,
        priority: selectedPriority
      });
      setNotices(data);
    } catch (error) {
      console.error('Error fetching notices:', error);
      toast.error('Failed to fetch notices', {
        position: 'top-right',
        theme: 'dark'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this notice?')) {
      try {
        await deleteNotice(id);
        toast.success('Notice deleted successfully!', {
          position: 'top-right',
          theme: 'dark'
        });
        fetchNotices();
      } catch (error) {
        toast.error('Failed to delete notice', {
          position: 'top-right',
          theme: 'dark'
        });
        console.error('Error deleting notice:', error);
      }
    }
  };

  return (
    <div className="notice-board">
      <div className="notice-board__controls">
        <div className="search-box">
          <FiSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search notices..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-controls">
          <div className="filter-group">
            <FiFilter className="filter-icon" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="filter-select"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <select
              value={selectedPriority}
              onChange={(e) => setSelectedPriority(e.target.value)}
              className="filter-select"
            >
              <option value="All">All Priorities</option>
              {priorities.slice(1).map(pri => (
                <option key={pri} value={pri}>{pri} Priority</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="loading-container">
          <div className="spark-loader"></div>
          <p>Loading notices...</p>
        </div>
      ) : notices.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state__icon">📋</div>
          <h3>No Notices Found</h3>
          <p>There are currently no notices to display.</p>
        </div>
      ) : (
        <div className="notices-grid">
          {notices.map((notice) => (
            <NoticeCard
              key={notice._id}
              notice={notice}
              isAdmin={isAdmin}
              onEdit={onEditNotice}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default NoticeBoard;
