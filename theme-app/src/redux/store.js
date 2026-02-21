import rootReducer from './reducers';
import { createStore } from 'redux';
let initialState = {};

const store = createStore(rootReducer, initialState);

export default store;