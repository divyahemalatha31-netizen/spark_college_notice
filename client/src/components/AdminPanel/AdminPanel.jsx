import React, { useState, useEffect } from 'react';
import { FiPlus, FiX } from 'react-icons/fi';
import SparkButton from '../SparkButton/SparkButton';
import { createNotice, updateNotice } from '../../services/api';
import { toast } from 'react-toastify';
import './AdminPanel.css';

const AdminPanel = ({ onNoticeAdded, editingNotice, onEditComplete }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'General',
    priority: 'Medium',
    date: new Date().toISOString().split('T')[0]
  });
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const categories = ['Academic', 'Events', 'Exams', 'Placements', 'Sports', 'Cultural', 'General'];
  const priorities = ['Low', 'Medium', 'High'];

  useEffect(() => {
    if (editingNotice) {
      setFormData({
        title: editingNotice.title,
        description: editingNotice.description,
        category: editingNotice.category,
        priority: editingNotice.priority,
        date: new Date(editingNotice.date).toISOString().split('T')[0]
      });
      setIsOpen(true);
    }
  }, [editingNotice]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = new FormData();
      data.append('title', formData.title);
      data.append('description', formData.description);
      data.append('category', formData.category);
      data.append('priority', formData.priority);
      data.append('date', formData.date);
      
      if (file) {
        data.append('file', file);
      }

      if (editingNotice) {
        await updateNotice(editingNotice._id, data);
        toast.success('Notice updated successfully!', {
          position: 'top-right',
          theme: 'dark'
        });
        onEditComplete();
      } else {
        await createNotice(data);
        toast.success('Notice created successfully!', {
          position: 'top-right',
          theme: 'dark'
        });
      }

      onNoticeAdded();
      handleClose();
    } catch (error) {
      toast.error('Failed to save notice. Please try again.', {
        position: 'top-right',
        theme: 'dark'
      });
      console.error('Error saving notice:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setIsOpen(false);
    setFormData({
      title: '',
      description: '',
      category: 'General',
      priority: 'Medium',
      date: new Date().toISOString().split('T')[0]
    });
    setFile(null);
    if (editingNotice) {
      onEditComplete();
    }
  };

  return (
    <div className="admin-panel">
      <SparkButton
        onClick={() => setIsOpen(true)}
        variant="primary"
        icon={<FiPlus />}
        className="admin-panel__add-button"
      >
        Add New Notice
      </SparkButton>

      {isOpen && (
        <div className="modal-overlay" onClick={handleClose}>
          <div className="modal-content fade-in" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="gradient-text">
                {editingNotice ? 'Edit Notice' : 'Create New Notice'}
              </h2>
              <button onClick={handleClose} className="modal-close">
                <FiX />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="notice-form">
              <div className="form-group">
                <label>Title *</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  placeholder="Enter notice title"
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label>Description *</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  placeholder="Enter notice description"
                  className="form-textarea"
                  rows="5"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Category *</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="form-select"
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>Priority *</label>
                  <select
                    name="priority"
                    value={formData.priority}
                    onChange={handleChange}
                    className="form-select"
                  >
                    {priorities.map(pri => (
                      <option key={pri} value={pri}>{pri}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>Date *</label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    className="form-input"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Attachment (Optional)</label>
                <input
                  type="file"
                  onChange={handleFileChange}
                  className="form-file"
                  accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.txt"
                />
                {file && (
                  <span className="file-name">Selected: {file.name}</span>
                )}
              </div>

              <div className="form-actions">
                <SparkButton type="button" variant="outline" onClick={handleClose}>
                  Cancel
                </SparkButton>
                <SparkButton type="submit" variant="success" disabled={loading}>
                  {loading ? 'Saving...' : (editingNotice ? 'Update Notice' : 'Create Notice')}
                </SparkButton>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
