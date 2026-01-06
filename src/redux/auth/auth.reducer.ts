const initialState = {
  userId: null,
  token: null,
  loading: false,
  error: null,
  hydrated: false, // 👈 ADD THIS
};

export default function authReducer(state = initialState, action: any) {
  switch (action.type) {
    case 'LOGIN_REQUEST':
    case 'REGISTER_REQUEST':
      return { ...state, loading: true, error: null };

    case 'LOGIN_SUCCESS':
    case 'REGISTER_SUCCESS':
      return {
        ...state,
        loading: false,
        userId: action.payload.userId,
        token: action.payload.token,
        error: null,
      };

    case 'LOGIN_FAILURE':
    case 'REGISTER_FAILURE':
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    /* 🔥 HYDRATE FROM ASYNC STORAGE */
    case 'AUTH_HYDRATE_SUCCESS':
      return {
        ...state,
        userId: action.payload.userId,
        token: action.payload.token,
        hydrated: true,
      };

    case 'AUTH_HYDRATE_COMPLETE':
      return {
        ...state,
        hydrated: true,
      };

    case 'LOGOUT':
      return initialState;

    default:
      return state;
  }
}
