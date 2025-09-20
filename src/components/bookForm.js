// BookForm.js
import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
  Grid,
} from "@mui/material";

export const BookForm = ({ open, onClose, onSubmit, bookData }) => {
  const [book, setBook] = useState({
    title: "",
    author: "",
    genre: "",
    publishedYear: "",
    status: "Available",
  });

  const [errors, setErrors] = useState({});
  useEffect(() => {
    if (bookData) {
      setBook(bookData);
    } else {
      setBook({
        title: "",
        author: "",
        genre: "",
        publishedYear: "",
        status: "Available",
      });
    }
    setErrors({});
  }, [bookData, open]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBook((prev) => ({ ...prev, [name]: value }));
  };

  // Validation
  const validate = () => {
    const tempErrors = {};
    if (!book.title.trim()) tempErrors.title = "Title is required";
    if (!book.author.trim()) tempErrors.author = "Author is required";
    if (!book.genre.trim()) tempErrors.genre = "Genre is required";
    if (!book.publishedYear || isNaN(book.publishedYear))
      tempErrors.publishedYear = "Valid year is required";
    if (!book.status) tempErrors.status = "Status is required";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) {
      onSubmit(book);
      onClose();
    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle sx={{ fontSize: "1.5rem", fontWeight: "600" }}>{bookData ? "Edit Book" : "Add Book"}</DialogTitle>
      <DialogContent>
        <Grid container spacing={2} sx={{ mt: 1 }}>

          <TextField
            label="Title"
            name="title"
            value={book.title}
            onChange={handleChange}
            fullWidth
            variant="outlined"
            error={!!errors.title}
            helperText={errors.title}
          />


          <TextField
            label="Author"
            name="author"
            value={book.author}
            onChange={handleChange}
            fullWidth
            variant="outlined"
            error={!!errors.author}
            helperText={errors.author}
          />


          <TextField
            label="Genre"
            name="genre"
            value={book.genre}
            onChange={handleChange}
            fullWidth
            variant="outlined"
            error={!!errors.genre}
            helperText={errors.genre}
          />
          <TextField
            label="Published Year"
            name="publishedYear"
            type="number"
            value={book.publishedYear}
            onChange={handleChange}
            fullWidth
            variant="outlined"
            error={!!errors.publishedYear}
            helperText={errors.publishedYear}
          />

          <TextField
            select
            label="Status"
            name="status"
            value={book.status}
            onChange={handleChange}
            fullWidth
            variant="outlined"
            error={!!errors.status}
            helperText={errors.status}
          >
            <MenuItem value="Available">Available</MenuItem>
            <MenuItem value="Issued">Issued</MenuItem>
          </TextField>
        </Grid>
      </DialogContent>
      <DialogActions sx={{ mr: 2 }}>
        <Button sx={{ border: "1px solid #000", color: "black", }} onClick={onClose} variant="outlined">
          Cancel
        </Button>
        <Button sx={{
          backgroundColor: "#1e40af",
          color: "#fff",
          "&:hover": { backgroundColor: "#1e3a8a" },
        }} variant="contained" onClick={handleSubmit}>
          {bookData ? "Update" : "Add"}
        </Button>
      </DialogActions>
    </Dialog>

  );
};
