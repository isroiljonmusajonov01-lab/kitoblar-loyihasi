import { useRef } from "react";
const AddForm = ({getBooks}) => {
  const inputTitle = useRef(null);
  const inputAuthor = useRef(null);
  const inputYear = useRef(null);
  const inputGenre = useRef(null);

  const sendData = async (event) => {
    event.preventDefault();
    const data = {
      title: inputTitle.current.value,
      author: inputAuthor.current.value,
      year: inputYear.current.value,
      genre: inputGenre.current.value,
    };
    
    const response = await fetch("http://localhost:3001/api/books",{
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    await response.json();
   getBooks();
  };

  return  (
   <section className="form-section">
  <h2 className="section-title">Yangi kitob qo'shish</h2>
  <form onSubmit={sendData} id="add-form" className="add-form">
    <div className="form-row">
      <input
       ref={inputTitle}
       type="text"
       id="title"
       placeholder="Kitob nomi"
       className="input"
       required 
      />
      <input
      ref={inputAuthor}
       type="text"
       id="author"
       placeholder="Muallif"
       className="input"
       required 
      />
    </div>
    <div className="form-row">
      <input
       type="number" 
       id="year" 
       ref={inputYear}
       placeholder="Yil" 
       className="input" 
       required />
      <input 
      type="text" 
      id="genre" 
      ref={inputGenre}
      placeholder="Janr" 
      className="input" 
      required />
    </div>
    <button type="submit" className="btn-add">+ Qo'shish</button>
  </form>
</section>
  );
};




export default AddForm;