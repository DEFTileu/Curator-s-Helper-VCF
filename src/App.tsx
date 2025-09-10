import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ContactsProvider } from './contexts/ContactsContext';
import Layout from './components/Layout';
import ContactsPage from './pages/ContactsPage';
import GuidePage from './pages/GuidePage';

function App() {
  return (
    <ContactsProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<ContactsPage />} />
            <Route path="/guide" element={<GuidePage />} />
          </Routes>
        </Layout>
      </Router>
    </ContactsProvider>
  );
}

export default App;