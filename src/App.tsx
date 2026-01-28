import { Routes, Route, Navigate } from 'react-router-dom';
import TabNavigation from './components/Navigation/TabNavigation';
import FluxPatternPage from './components/pages/FluxPatternPage';
import UseStatePage from './components/pages/UseStatePage';
import StateMutationPage from './components/pages/StateMutationPage';
import ListRenderingPage from './components/pages/ListRenderingPage';
import ReRenderingPage from './components/pages/ReRenderingPage';
import ContextAPIPage from './components/pages/ContextAPIPage';
import APIIntegrationPage from './components/pages/APIIntegrationPage';

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>React Introduction Guide</h1>
        <p>Java/Spring Boot 개발자를 위한 React 기초 튜토리얼</p>
      </header>
      <TabNavigation />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Navigate to="/flux-pattern" replace />} />
          <Route path="/flux-pattern" element={<FluxPatternPage />} />
          <Route path="/use-state" element={<UseStatePage />} />
          <Route path="/state-mutation" element={<StateMutationPage />} />
          <Route path="/list-rendering" element={<ListRenderingPage />} />
          <Route path="/re-rendering" element={<ReRenderingPage />} />
          <Route path="/context-api" element={<ContextAPIPage />} />
          <Route path="/api-integration" element={<APIIntegrationPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
