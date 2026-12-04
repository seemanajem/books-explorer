
import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

function BookDetails() {

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);

  const { id } = useParams();


  useEffect(() => {
    axios.get(`https://openlibrary.org/works/${id}.json`)
      .then((result) => {
        console.log(result.data);
        setBook(result.data);
        setLoading(false);
      })
  }, [id]);
  if (loading === true) {
    return <p>Loading!!!</p>
  } else {
    return (
      <>
        <h3>{book.title}</h3>

        {book.covers && book.covers.length > 0 ?(<img style={{ maxWidth: "20%", margin: "0 auto" }} src={`https://covers.openlibrary.org/b/id/${book.covers[0]}-L.jpg`} />
        ):( <p>No cover available.</p>)}


        {book.description ? (typeof book.description === "object" ? (
          <p>{book.description.value}</p>)
          : (<p>{book.description}</p>)

        ) :
          (<p>No description available.</p>)}

        <Link to="/books"> back to books</Link>
      </>

    )


  }



}






export default BookDetails;