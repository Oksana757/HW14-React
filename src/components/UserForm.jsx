import React, { useState } from 'react';
import { connect } from 'react-redux';
import { setUserInfo } from '../redux/actions';
import './UserForm.css';

const UserForm = ({ setUserInfo, currentUser }) => {
  // Инициализируем форму с данными из Redux
  const [formData, setFormData] = useState({
    name: currentUser.name || '',
    status: currentUser.status || '',
    email: currentUser.email || '',
    age: currentUser.age || '',
    bio: currentUser.bio || '',
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // Для числового поля преобразуем значение в число
    const processedValue = name === 'age' ? (value === '' ? '' : Number(value)) : value;
    
    setFormData({
      ...formData,
      [name]: processedValue,
    });
    
    // Очистка ошибки при изменении поля
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: '',
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name?.trim()) {
      newErrors.name = 'Имя обязательно';
    }
    
    if (!formData.email?.trim()) {
      newErrors.email = 'Email обязателен';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Некорректный email';
    }
    
    if (!formData.age) {
      newErrors.age = 'Возраст обязателен';
    } else if (formData.age < 1 || formData.age > 150) {
      newErrors.age = 'Возраст должен быть от 1 до 150';
    }
    
    if (!formData.status) {
      newErrors.status = 'Статус обязателен';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      setUserInfo(formData);
      alert('Профиль успешно обновлен!');
    }
  };

  const handleReset = () => {
    // Сбрасываем к данным из Redux store
    setFormData({
      name: currentUser.name || '',
      status: currentUser.status || '',
      email: currentUser.email || '',
      age: currentUser.age || '',
      bio: currentUser.bio || '',
    });
    setErrors({});
  };

  return (
    <div className="user-form-container">
      <h2 className="form-title">Редактирование профиля</h2>
      
      <form onSubmit={handleSubmit} className="user-form">
        <div className="form-group">
          <label htmlFor="name">Имя:</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={errors.name ? 'error' : ''}
            placeholder="Введите имя"
          />
          {errors.name && <span className="error-message">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={errors.email ? 'error' : ''}
            placeholder="example@email.com"
          />
          {errors.email && <span className="error-message">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="age">Возраст:</label>
          <input
            type="number"
            id="age"
            name="age"
            value={formData.age}
            onChange={handleChange}
            min="1"
            max="150"
            className={errors.age ? 'error' : ''}
            placeholder="25"
          />
          {errors.age && <span className="error-message">{errors.age}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="status">Статус:</label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
            className={errors.status ? 'error' : ''}
          >
            <option value="">Выберите статус</option>
            <option value="Активен">Активен</option>
            <option value="Неактивен">Неактивен</option>
            <option value="В отпуске">В отпуске</option>
            <option value="В командировке">В командировке</option>
          </select>
          {errors.status && <span className="error-message">{errors.status}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="bio">О себе:</label>
          <textarea
            id="bio"
            name="bio"
            value={formData.bio}
            onChange={handleChange}
            rows="4"
            placeholder="Расскажите о себе, своих увлечениях, опыте работы..."
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            Сохранить изменения
          </button>
          <button type="button" className="btn btn-secondary" onClick={handleReset}>
            Сбросить
          </button>
        </div>
        
        <div className="form-info">
          <small>
            При нажатии "Сбросить" форма вернется к текущим данным профиля.
          </small>
        </div>
      </form>
    </div>
  );
};

const mapStateToProps = (state) => ({
  currentUser: state,
});

const mapDispatchToProps = {
  setUserInfo,
};

export default connect(mapStateToProps, mapDispatchToProps)(UserForm);