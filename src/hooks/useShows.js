import { useReducer, useEffect } from 'react';
import { searchShows, getPopularShows } from '../api/tvmaze';

const initialState = {
  loading: true,
  error: null,
  data: [],
  query: 'Foundation',
  filters: {
    genre: 'all',
    language: 'all',
    rating: 0,
  },
  watchlist: [],
  currentPage: 1,
  showsPerPage: 6,
};

const reducer = (state, action) => {
  switch (action.type) {
    case 'FETCH_INIT':
      return { ...state, loading: true, error: null };
    case 'FETCH_SUCCESS':
      return { ...state, loading: false, data: action.payload };
    case 'FETCH_FAILURE':
      return { ...state, loading: false, error: action.payload };
    case 'SET_QUERY':
      return { ...state, query: action.payload, currentPage: 1 };
    case 'SET_FILTERS':
      return { ...state, filters: { ...state.filters, ...action.payload }, currentPage: 1 };
    case 'SET_WATCHLIST':
      return { ...state, watchlist: action.payload };
    case 'ADD_WATCHLIST':
      if (state.watchlist.find(show => show.id === action.payload.id)) {
        return state;
      }
      return { ...state, watchlist: [...state.watchlist, action.payload] };
    case 'REMOVE_WATCHLIST':
      return {
        ...state,
        watchlist: state.watchlist.filter(show => show.id !== action.payload.id),
      };
    case 'CLEAR_WATCHLIST':
      return { ...state, watchlist: [] };
    case 'SET_PAGE_SIZE':
      return { ...state, showsPerPage: action.payload, currentPage: 1 };
    case 'SET_CURRENT_PAGE':
      return { ...state, currentPage: action.payload };
    default:
      throw new Error(`Unhandled action type: ${action.type}`);
  }
};

export const useShows = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    let isMounted = true; 

    const fetchData = async () => {
      dispatch({ type: 'FETCH_INIT' });
      try {
        let results;
        if (state.query.trim()) {
          results = await searchShows(state.query);
        } else {
          results = await getPopularShows();
        }
        if (isMounted) {
          dispatch({ type: 'FETCH_SUCCESS', payload: results });
        }
      } catch (err) {
        if (isMounted) {
          dispatch({ type: 'FETCH_FAILURE', payload: 'Veriler alınırken bir hata oluştu.' });
        }
      }
    };

    const handler = setTimeout(() => {
      fetchData();
    }, 300);

    return () => {
      isMounted = false;
      clearTimeout(handler);
    };
  }, [state.query, dispatch]);

  return { state, dispatch };
};