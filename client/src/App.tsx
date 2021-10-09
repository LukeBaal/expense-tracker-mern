import React, { useState } from 'react';
import { Header } from './components/Header';
import { Summary } from './components/Summary';
import { Recurring } from './components/Recurring';
import { Tab } from './components/common/Tab'

import { GlobalProvider } from './context/GlobalState';

import './App.css';
import './style/common/tabs.css';

function App() {
  const [activeTab, setActiveTab] = useState('Summary');

  return (
    <GlobalProvider>
      <div className="header-container">
        <Header />
        <ul className="nav nav-tabs">
          <Tab name="Summary" activeTab={activeTab} setActiveTab={setActiveTab}/>
          <Tab name="Recurring" activeTab={activeTab} setActiveTab={setActiveTab}/>
        </ul>
      </div>
      <div className="container tab-panel-containr">
        {activeTab === 'Summary' ? <Summary /> : null}
        {activeTab === 'Recurring' ? <Recurring /> : null}
      </div>
    </GlobalProvider>
  );
}

export default App;
