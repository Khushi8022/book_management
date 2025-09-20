import { ADD_BOOK, DELETE_BOOK, EDIT_BOOK, FETCH_BOOK_LIST } from "../constant";

export function fetchBookList() {
  return {
    type: FETCH_BOOK_LIST,
  };
}

export function addBookData(data) {
  return {
    type: ADD_BOOK,
    payload: data,
  };
}

export function editBookData({finalObj, id}) {
  return {
    type: EDIT_BOOK,
    payload: {finalObj, id},
  };
}

export function deleteRecord(id) {
  return {
    type: DELETE_BOOK,
    payload: id,
  };
}