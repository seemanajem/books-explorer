
import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Books() {

  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    axios.get("https://openlibrary.org/search.json?q=programming")
      .then((result) => {

        console.log(result.data.docs);
        setBooks(result.data.docs);
        setLoading(false);

      });
  },
    []);

  useEffect(() => {
    console.log("Loading");
  }, [loading]);



  if (loading === true) {
    return <p>Loading!!!</p>
  } else {
    return (

      <ul>

        {books.map((book) => {
          const id = book.key.split('/').pop();
          return (
            <li key={book.key}>

              <Link to={`/books/${id}`}>Book Details   </Link>
              <h3> {book.title} </h3>
              <h4> {book.author_name}</h4>

              {book.cover_i ? (
                <img src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`} alt={book.title} />
              ) : (<p>No cover</p>)}




            </li>


          );


        })}




      </ul>
    )
  }







}

export default Books;
