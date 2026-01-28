import { NavLink } from 'react-router-dom';
import './TabNavigation.css';

interface TabItem {
  path: string;
  label: string;
}

const tabs: TabItem[] = [
  { path: '/flux-pattern', label: '1. Flux Pattern' },
  { path: '/use-state', label: '2. useState' },
  { path: '/state-mutation', label: '3. State Mutation' },
  { path: '/list-rendering', label: '4. List Rendering' },
  { path: '/re-rendering', label: '5. Re-rendering' },
  { path: '/context-api', label: '6. Context API' },
  { path: '/api-integration', label: '7. API Integration' },
];

const TabNavigation = () => {
  return (
    <nav className="tab-navigation">
      <div className="tab-container">
        {tabs.map((tab) => (
          <NavLink
            key={tab.path}
            to={tab.path}
            className={({ isActive }) =>
              `tab-item ${isActive ? 'active' : ''}`
            }
          >
            {tab.label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default TabNavigation;
