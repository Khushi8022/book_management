import { useState, useEffect } from "react";
import {
  Box,
  Button,
  Grid,
  Select,
  MenuItem,
  Typography,
  FormControl,
  InputLabel,
  Dialog,
  DialogActions,
  TextField,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import DeleteIcon from "@mui/icons-material/Delete";
import {BooksTable, BookForm} from "../../components";
import {
  addBookData,
  fetchBookList,
  deleteRecord,
  editBookData,
} from "../../redux/actions/user";

const Dashboard = () => {
  const dispatch = useDispatch();
  const [sortStatus, setSortStatus] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [openFormModal, setOpenFormModal] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);

  const { bookList, apiStatus, apiMessage } = useSelector(
    (state) => state.userReducer
  );

  useEffect(() => {
    dispatch(fetchBookList());
  }, []);

  const filteredBooks = Array.isArray(bookList)
    ? bookList.filter((book) => {
      const matchesStatus =
        sortStatus === "" ? true : book.status === sortStatus;
      const matchesSearch =
        book.title?.toLowerCase().includes(searchQuery) ||
        book.author?.toLowerCase().includes(searchQuery);
      return matchesStatus && matchesSearch;
    })
    : [];

  const handleSortChange = (event) => {
    setSortStatus(event.target.value);
  };

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value.toLowerCase());
  };

  const handleAddBook = () => {
    setSelectedBook(null);
    setOpenFormModal(true);
  };

  const handleEditBook = (book) => {
    setSelectedBook(book);
    setOpenFormModal(true);
  };

  const handleDeleteBook = (book) => {
    setSelectedBook(book);
    setOpenDeleteModal(true);
  };

  const confirmDelete = () => {
    if (selectedBook) {
      dispatch(deleteRecord(selectedBook._id));
    }
    setOpenDeleteModal(false);
  };

  const handleFormSubmit = (book) => {
    if (selectedBook) {
      // update
      dispatch(editBookData({ finalObj: book, id: selectedBook._id }));
    } else {
      // add new
      dispatch(addBookData(book));
    }
    setOpenFormModal(false);
  };

  return (
    <Grid sx={{ m: { xs: 2, sm: 4 } }}>
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" }, 
          justifyContent: "space-between",
          alignItems: { xs: "stretch", sm: "center" },
          mb: 2,
          gap: 2,
        }}
      >
        <Typography
          sx={{
            fontSize: { xs: 20, sm: 24 },
            fontWeight: "bold",
            textAlign: { xs: "center", sm: "left" }, 
          }}
        >
          📚 Book Management
        </Typography>

        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            gap: 2,
            alignItems: { xs: "stretch", sm: "center" },
            width: { xs: "100%", sm: "auto" },
          }}
        >
          {/* Search */}
          <TextField
            size="small"
            label="Search by Title or Author"
            variant="outlined"
            value={searchQuery}
            onChange={handleSearchChange}
            sx={{ width: { xs: "100%", sm: 250 } }}
          />

          {/* Filter */}
          <FormControl
            size="small"
            sx={{ minWidth: { xs: "100%", sm: 150 } }} 
          >
            <InputLabel>Status</InputLabel>
            <Select
              value={sortStatus}
              label="Status"
              onChange={handleSortChange}
            >
              <MenuItem value="">All</MenuItem>
              <MenuItem value="Available">Available</MenuItem>
              <MenuItem value="Issued">Issued</MenuItem>
            </Select>
          </FormControl>

          {/* Add Button */}
          <Button
            variant="contained"
            sx={{
              backgroundColor: "#1e40af",
              color: "#fff",
              "&:hover": { backgroundColor: "#1e3a8a" },
              width: { xs: "100%", sm: "auto" }, // ✅ full width button on mobile
            }}
            onClick={handleAddBook}
          >
            Add Book
          </Button>
        </Box>
      </Box>

      <Grid item xs={12}>
        <BooksTable
          books={filteredBooks}
          handleEdit={handleEditBook}
          handleDelete={handleDeleteBook}
        />
      </Grid>

      <Dialog
        open={openDeleteModal}
        onClose={() => setOpenDeleteModal(false)}
        fullWidth
        maxWidth="xs"
      >
        <Box sx={{ textAlign: "center", p: 2 }}>
          <DeleteIcon sx={{ color: "red", fontSize: 40, mb: 1 }} />
          <Typography sx={{ fontWeight: 700, fontSize: "1.25rem", mb: 2 }}>
            Are you sure you want to delete?
          </Typography>
          <Box sx={{ textAlign: "left", pl: { xs: 2, sm: 6 } }}>
            <Typography sx={{ mb: 1, fontSize: "1.1rem" }}>
              <strong>Title: </strong>
              {selectedBook?.title}
            </Typography>
            <Typography sx={{ mb: 1, fontSize: "1.1rem" }}>
              <strong>Author: </strong>
              {selectedBook?.author}
            </Typography>
          </Box>
          <DialogActions
            sx={{
              justifyContent: "center",
              mt: 2,
              flexWrap: "wrap",
              gap: 1,
            }}
          >
            <Button
              variant="outlined"
              onClick={() => setOpenDeleteModal(false)}
              sx={{
                border: "1px solid #000",
                color: "black",
                flex: { xs: 1, sm: "auto" },
              }}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              color="error"
              onClick={confirmDelete}
              disabled={!selectedBook}
              sx={{ flex: { xs: 1, sm: "auto" } }}
            >
              Delete
            </Button>
          </DialogActions>
        </Box>
      </Dialog>

      {/* Book Form */}
      <BookForm
        open={openFormModal}
        onClose={() => setOpenFormModal(false)}
        onSubmit={handleFormSubmit}
        bookData={selectedBook}
      />
    </Grid>

  );
};

export default Dashboard;
