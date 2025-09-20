import { 
  ADD_BOOK_SUCCESS, 
  DELETE_BOOK_SUCCESS, 
  EDIT_BOOK_SUCCESS, 
  FETCH_BOOK_LIST_SUCCESS 
} from "../constant";
import { API_CALLING } from "../constant/common";

const initialState = {
  bookList: [],
  apiStatus: "",
  apiMessage: "",
  isLoading: false,
};

export const userReducer = (state = initialState, action) => {
  switch (action.type) {
    case API_CALLING:
      return {
        ...state,
        isLoading: true,
      };

    case FETCH_BOOK_LIST_SUCCESS: {
      const response = action.response;
      return {
        ...state,
        isLoading: false,
        bookList: response,
      };
    }

    case ADD_BOOK_SUCCESS: {
      const response = action.response;
      const status = response?.status; 
      return {
        ...state,
        isLoading: false,
        apiStatus: status,
        apiMessage: status === 200 ? "Added successfully" : "Failed to add",
        bookList: [...state.bookList, response],
      };
    }

    case EDIT_BOOK_SUCCESS: {
      const { status, finalObj } = action.response;
      const updatedList = state.bookList.map((list) =>
        list._id === finalObj?._id ? { ...list, ...finalObj } : list
      );
      return {
        ...state,
        isLoading: false,
        apiStatus: status,
        apiMessage: status === 200 ? "Updated successfully" : "Failed to update",
        bookList: updatedList,
      };
    }

    case DELETE_BOOK_SUCCESS: {
      const response = action.response;
      const status = response?.status; 
      const updatedList = state.bookList.filter(
        (list) => list._id !== response?.id
      );
      return {
        ...state,
        isLoading: false,
        apiStatus: status,
        apiMessage: status === 200 ? "Deleted successfully" : "Failed to delete",
        bookList: updatedList,
      };
    }

    default:
      return state;
  }
};
