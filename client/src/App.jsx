import React, { useState } from 'react';
import Header from './components/Header/Header';
import AdminPanel from './components/AdminPanel/AdminPanel';
import NoticeBoard from './components/NoticeBoard/NoticeBoard';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';

function App() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [editingNotice, setEditingNotice] = useState(null);

  const toggleAdmin = () => {
    setIsAdmin(!isAdmin);
  };

  const handleNoticeAdded = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  const handleEditNotice = (notice) => {
    setEditingNotice(notice);
  };

  const handleEditComplete = () => {
    setEditingNotice(null);
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <div className="app">
      <Header isAdmin={isAdmin} toggleAdmin={toggleAdmin} />
      
      <main className="container">
        {isAdmin && (
          <AdminPanel 
            onNoticeAdded={handleNoticeAdded}
            editingNotice={editingNotice}
            onEditComplete={handleEditComplete}
          />
        )}
        
        <NoticeBoard 
          isAdmin={isAdmin}
          onEditNotice={handleEditNotice}
          refreshTrigger={refreshTrigger}
        />
      </main>

      <footer className="footer">
        <div className="container">
          <p className="footer__text">
            ✨ SPARK Notice Board System - College Edition | Built with 💡 and ⚡
          </p>
        </div>
      </footer>

      <ToastContainer />
    </div>
  );
}

export default App;
