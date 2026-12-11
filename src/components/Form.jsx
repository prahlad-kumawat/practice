import { useState } from "react";
function Form() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [textarea, setTextarea] = useState("");
  const [select, setSelect] = useState("");

  function handleName(e) {
    setName(e.target.value);
  }
  function handleEmail(e) {
    setEmail(e.target.value);
  }
  function handleTextarea(e) {
    setTextarea(e.target.value);
  }
  function handleSelect(e) {
    setSelect(e.target.value);
  }

  const [formData, setFormData] = useState({
    firstname: 'John',
    lastname: 'John',
    tomato: true,
    onion: false
  });
  function fullForm(e){
    const target = e.target;
    const name = target.name;
    const value = target.value === 'checkbox' ? target.checked : target.value;
    setFormData(values => ({...values, [name]: value}));
  }


  function handleSubmit(e) {
    e.preventDefault();
    alert(`I am ${name} and my Email is ${email}`);
  }
  return (
    <>
      <h1>My Form</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>
            Name:
            <input type="text" value={name} onChange={handleName} />
          </label>
        </div>
        <div>
          <label>
            Email:
            <input type="email" value={email} onChange={handleEmail} />
          </label>
        </div>
        <div>
          {" "}
          <label>
            Select:<select value={select} onChange={handleSelect}>
            <option value="Ford">Ford</option>
            <option value="Volvo">Volvo</option>
            <option value="Fiat">Fiat</option>
            <option value="Mahindra">Mahindra</option>
            <option value="Red">Red</option>
            </select>
          </label>
        </div>
        <div>
          <label>
            Textarea:
            <textarea value={textarea} onChange={handleTextarea} />
          </label>
        </div>
        <input type="submit" />
        <p>Name: {name}</p>
        <p>Email: {email}</p>
        <p>Select: {select}</p>
        <p>Textarea: {textarea}</p>
      </form>
      <form>
        <input type="text" name="firstname" value={formData.firstname} onChange={fullForm}/>
        <input type="text" name="lastname" value={formData.lastname} onChange={fullForm}/>
        <label>
            Tomato:<input type="checkbox" name="tomato" value={formData.tomato} onChange={fullForm}/></label>
        <label>
            Onion:<input type="checkbox" name="onion" value={formData.onion} onChange={fullForm}/></label>
        <p>Current values: {formData.firstname} {formData.lastname} {formData.tomato} {formData.onion}</p>
      </form>
    </>
  );
}
export default Form;
