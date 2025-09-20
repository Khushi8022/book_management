import { put } from "redux-saga/effects";
import { ADD_BOOK, ADD_BOOK_SUCCESS, DELETE_BOOK, DELETE_BOOK_SUCCESS, EDIT_BOOK, EDIT_BOOK_SUCCESS, FETCH_BOOK_LIST, FETCH_BOOK_LIST_SUCCESS } from "../constant";
import { API_CALLING, API_FAILURE } from "../constant/common";
import { takeLatest } from "redux-saga/effects";
import { Api } from "../../utils/api";

const BASEURL = "https://crudcrud.com/api/d839cb9a1b454b12b7aeb4d2f0f4eff8";

function* fetchBookList() {
  try {
    yield put({ type: API_CALLING });
    const response = yield Api.get(BASEURL, `/create-book`);
    const tempData = response.data;
    yield put({ type: FETCH_BOOK_LIST_SUCCESS, response: tempData });
  } catch (error) {
    yield put({ type: API_FAILURE, error: error.message });
  }
}

function* addBookData(data) {
  try {
    yield put({ type: API_CALLING });
    const response = yield Api.post(BASEURL, `/create-book`, data.payload);
    yield put({ type: ADD_BOOK_SUCCESS, response: response.data });
  } catch (error) {
    yield put({ type: API_FAILURE, error: error.message });
  }
}


function* editBookData(data) {
  const rowId = data.payload.id;
  const bookObj = data.payload.finalObj;
  const finalObj = {
    "title": bookObj.title,
    "author": bookObj.author,
    "genre": bookObj.genre,
    "publishedYear": bookObj.publishedYear,
    "status": bookObj.status,
  }
  try {
    yield put({ type: API_CALLING });
    const response = yield Api.put(BASEURL, `/create-book/${rowId}`, finalObj);
    yield put({ type: EDIT_BOOK_SUCCESS, response: { status: response.status, finalObj: { ...finalObj, _id: rowId } } });
  } catch (error) {
    yield put({ type: API_FAILURE, error: error.message });
  }
}

function* deleteRecord(data) {
  const id = data.payload;
  try {
    yield put({ type: API_CALLING });
    const response = yield Api.delete(BASEURL, `/create-book/${id}`);
    yield put({ type: DELETE_BOOK_SUCCESS, response: { id: id } });

  } catch (error) {
    yield put({ type: API_FAILURE, error: error.message });
  }
}


export function* getUserSaga() {
  yield takeLatest(FETCH_BOOK_LIST, fetchBookList);
  yield takeLatest(ADD_BOOK, addBookData);
  yield takeLatest(EDIT_BOOK, editBookData);
  yield takeLatest(DELETE_BOOK, deleteRecord);
}
