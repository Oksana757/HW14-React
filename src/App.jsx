import React from 'react';
import { Provider } from 'react-redux';
import store from './redux/store';
import User from './components/User';
import UserForm from './components/UserForm';
import './App.css';

function App() {
  return (
    <Provider store={store}>
      <div className="app">
        <header className="app-header">
          <h1>Управление профилем пользователя</h1>
          <p>React + Redux приложение</p>
        </header>
        
        <main className="app-main">
          <div className="app-container">
            <div className="profile-section">
              <h2>Профиль пользователя</h2>
              <User />
            </div>
            
            <div className="form-section">
              <h2>Редактирование профиля</h2>
              <UserForm />
            </div>
          </div>
        </main>
        
        <footer className="app-footer">
          <p>Данные хранятся в Redux Store и синхронизируются между компонентами</p>
        </footer>
      </div>
    </Provider>
  );
}

export default App;
