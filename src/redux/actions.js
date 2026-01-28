// Типы действий
export const SET_USER_INFO = 'SET_USER_INFO';

// Создатель действия (action creator)
export const setUserInfo = (userInfo) => ({
  type: SET_USER_INFO,
  payload: userInfo,
});