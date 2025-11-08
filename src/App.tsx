import './App.css'
import Main from './components/Main/Main';
import { Routes, Route, Navigate, BrowserRouter } from "react-router-dom";
import VacancyPage from './components/VacancyPage/VacancyPage'
import NotFoundPage from './components/NotFoundPage/NotFoundPage';
import Layout from './components/Layout/Layout';
import AboutPage from './components/AboutPage/AboutPage';

function AppContent() {
  return (
    <>

      <div>
        <Routes>
          <Route path="/" element={<Layout />} >
            <Route index element={<Navigate to="vacancies/moscow" replace />} />
            <Route path="vacancies/moscow" element={<Main city="1" />} />
            <Route path="vacancies/petersburg" element={<Main city="2" />} />
            <Route path="vacancies/:id" element={<VacancyPage />} />
            <Route path="*" element={<NotFoundPage />} />
            <Route path="about" element={<AboutPage />} />
          </Route>

        </Routes>
      </div>
    </>
  );
}

function App() {
  return (
    <BrowserRouter basename="/Job-site-router-layout">
      <AppContent />
    </BrowserRouter>
  );
}

export default App
