import React, { useState } from "react";

export default function TextForm(props) {
  const [text, setText] = useState(" ");
  const handleUpClick = () => {
    console.log("Uppercase was clicked" + text);
    let newText = text.toUpperCase();
    setText(newText);
    props.showAlert("Converted to Uppercase!", "success");
  };
  const handleLowClick = () => {
    console.log("Lowercase was clicked" + text);
    let newText = text.toLowerCase();
    setText(newText);
    props.showAlert("Converted to Lowercase!", "success");
  }

  const hancdleOnChange = (event) => {
    console.log("On change");
    setText(event.target.value);
  };

  const clearText = () => {
    setText("");
  };

  return (
    <>
      <div className="container" style={{color: props.mode === 'dark' ? 'white' : '#042743'}}>
        <h1> {props.heading} </h1>
        <div className="mb-3">
          <textarea
            className="form-control"
            id="myBox"
            value={text}
            onChange={hancdleOnChange}
            rows="8"
            style ={{backgroundColor: props.mode === 'dark' ? '#13466e' : 'white', color: props.mode === 'dark' ? 'white' : 'black'}}
          ></textarea>
        </div>
        <button className="btn btn-primary mx-2 my-2" onClick={handleUpClick}>
          Convert to Uppercase
        </button>
        <button className="btn btn-primary mx-2 my-2" onClick={handleLowClick}>
          Convert to Lowercase
        </button>
        <button className="btn btn-primary mx-2 my-2" onClick={clearText}>
          Clear Text
        </button>
      </div>
      
      <div className="container" my-3 style={{color: props.mode === 'dark' ? 'white' : '#042743'}}>
        <h1>{props.headingSum}</h1>
        <p>{text.split(/\s+/).filter((ele) => ele !== "").length} words and {text.length} characters</p>
        <p>{0.008 * (text.split(" ").filter((ele) => ele !== "").length)} minutes to read</p>
        <h2>Preview</h2>
        <p>{text.length > 0 ? text : "Enter text in the textbox above to preview"}</p>
      </div>
    </>
  );
}
