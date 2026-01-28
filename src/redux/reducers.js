import { SET_USER_INFO } from './actions';

// Начальное состояние
const initialState = {
  name: 'Иван Иванов',
  status: 'Активен',
  email: 'ivan@example.com',
  age: 30,
  bio: 'Люблю программирование и путешествия',
};

// Редьюсер
const userReducer = (state = initialState, action) => {
  switch (action.type) {
    case SET_USER_INFO:
      return {
        ...state,
        ...action.payload,
      };
    default:
      return state;
  }
};

export default userReducer;