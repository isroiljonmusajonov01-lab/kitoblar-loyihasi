import { useEffect, useState } from "react";
import BookList from "./components/BookList";
import Header from "./components/Header";
import AddForm from "./components/AddForm";

function App() {
  const [books, setBooks] = useState([]);
   const getBooks = async () => {
      const response = await fetch("http://localhost:3001/api/books")
      const data = await response.json();
      setBooks(data);
    };
    useEffect(() => {
      getBooks();
   },[]);
  return  (
  <>
  <Header />
  <main className="main">
    <div id="status" className="status hidden"></div>
      <AddForm getBooks = {getBooks}/>
    <section className="list-section">
        <BookList books = {books}/>
    </section>
  </main>
  </>
  );
}

export default App;
