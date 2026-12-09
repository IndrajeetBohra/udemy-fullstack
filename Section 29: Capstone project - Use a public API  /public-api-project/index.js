// Import the required packages
import express from "express";
import axios from "axios";

// Initialize Express
const app = express();

// Define the port
const PORT = 3000;

// Set EJS as the view engine
app.set("view engine", "ejs");

// Set the directory for EJS templates
app.set("views", "./views");

// Serve static files from the public directory
app.use(express.static("public"));

// Homepage route
app.get("/", (req, res) => {
  res.render("index");
});

// Handle book searches
app.get("/search", async (req, res) => {
  // Extract the search term from the URL
  const searchQuery = req.query.query;

  try {
    // Request matching books from Open Library
    const response = await axios.get("https://openlibrary.org/search.json", {
      params: {
        q: searchQuery,
        fields:
          "title,author_name,first_publish_year,cover_i,key,edition_count",
        limit: 10,
      },
    });

    const books = response.data.docs;

    // Render the search results
    res.render("book", {
      books: books,
      searchQuery: searchQuery,
    });
  } catch (error) {
    console.error("Error fetching books:", error.message);

    res.status(500).send("Unable to retrieve books. Please try again.");
  }
});

app.get("/book/:workId", async (req, res) => {
  const workId = req.params.workId;
  const searchCover = req.query.cover;

  try {
    const response = await axios.get(
      `https://openlibrary.org/works/${workId}.json`,
    );
    const book = response.data;

    const authors = await Promise.all(
      (book.authors || []).map(async (item) => {
        const authorKey = item.author.key;
        const authorResponse = await axios.get(
          `https://openlibrary.org${authorKey}.json`,
        );
        return authorResponse.data;
      }),
    );

    const editionsResponse = await axios.get(
      `https://openlibrary.org/works/${workId}/editions.json`,
      {
        params: {
          limit: 10,
        },
      },
    );

    const editions = editionsResponse.data.entries;

    res.render("details", {
      book: book,
      authors: authors,
      searchCover: searchCover,
      editions: editions,
    });

    // console.log(editions);
  } catch (error) {
    console.error("Error fetching book details:", error.message);
    res.status(500).send("Unable to retrieve book details.");
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
