import { Switch } from '@mui/material';
import React, { useState } from 'react'
import Fav from './images/img.jpg'

const App = () => {
  const [image1, setImage1] = useState(null);
  const [image2, setImage2] = useState(null);
  const [local, setLocal] = useState("");
  const [permanent, setPermanent] = useState("");
  const [role, setRole] = useState("student");
  const [course, setCourse] = useState("");
  const [friendInput, setfriendInput] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [checked, setChecked] = useState(false);
  const [agreed, setAgreed] = useState(false);

  const handleChange = (event) => {
    const switchActive = (event.target.checked);
    // setChecked(switchActive)
    if (switchActive) {
      setShowPopup(true)
    }
    else {
      setAgreed(false);
      setChecked(false);
    }
  };


  const handleImage1 = (e) => {
    let file = e.target.files[0];
    let img = URL.createObjectURL(file);
    setImage1(img);
  };
  const handleImage2 = (e) => {
    let file = e.target.files[0];
    let img = URL.createObjectURL(file);
    setImage2(img);
  };


  const handleCheckbox = (e) => {
    setPermanent(e.target.checked ? local : "");
  };

const handleSubmit = (e) => {
  e.preventDefault(); 
  if (agreed===true) return; 

};

<form onSubmit={handleSubmit}></form>


  let educationDetails = null;

  if (role === "student") {
    educationDetails = (
      <>
        <label>Last Attained Qualification</label>
        <input type="text" placeholder="Enter your qualification" />
        <br />
        <label>Year</label>
        <input type="text" placeholder="Enter your completion year" />
        <br />
        <label>College / University</label>
        <input type="text" placeholder="College / University" />
      </>
    );
  }

  if (role === "professional") {
    educationDetails = (
      <>
        <label>Designation</label>
        <input type="text" placeholder="Enter your Designation" />
        <br />
        <label>Company</label>
        <input type="text" placeholder="Company" />
      </>
    );
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <h2>Form</h2>
        <label>Name</label>
        <input type="text" placeholder="Enter Text" required />
        <br />

        <label>Email</label>
        <input type="email" placeholder="Enter Email" />
        <br />

        <label>Contact No.</label>
        <input type="phone" placeholder="Enter Contact no." />
        <br />

        <label>Date</label>
        <input type="date" />
        <br />

        <label>Gender</label>
        <label><input type="radio" name="gender" value="male" />Male</label>
        <label><input type="radio" name="gender" value="female" />Female</label>
        <label><input type="radio" name="gender" value="other" />Other</label>
        <br />

        <label>Aadhaar Card</label>
        <input type="file" accept="image/*" onChange={handleImage1} />
        {image1 && <img src={image1} />}
        <input type="file" accept="image/*" onChange={handleImage2} />
        {image2 && <img src={image2} />}

        <br />

        <h4>Parent / Guardian Details</h4>
        <label>Parent / Guardian Name</label>
        <input type="text" placeholder="Parent / Guardian Name" />
        <br />
        <label>Parent / Guardian Phone</label>
        <input type="phone" placeholder="Parent / Guardian Phone" />
        <br />

        <h4>Residential Address</h4>
        <label>Local Address</label>
        <input
          type="text"
          placeholder="Enter Your Local Address (Where You Stay In Jaipur)"
          value={local}
          onChange={(e) => setLocal(e.target.value)}
        />
        <br /><br />

        <label>
          <input type="checkbox" onChange={handleCheckbox} />
          Permanent Address Same As Local Address
        </label>
        <br /><br />

        <label>Permanent Address</label>
        <input
          type="text"
          placeholder="Enter Your Permanent Address (Address Of Your Hometown)"
          value={permanent}
          onChange={(e) => setPermanent(e.target.value)}
        />
        <br />

        <h4>Educational Details</h4>
        <label>Are You a:</label>
        <label>
          <input type="radio" onChange={() => setRole("student")} />
          Student
        </label>
        <label>
          <input type="radio" onChange={() => setRole("professional")} />
          Professional
        </label>
        <br /><br />

        {educationDetails}

        <h4>Course Details</h4>

        <select value={course} onChange={(e) => setCourse(e.target.value)}>
          <option>Select a Course</option>
          <option>Web Designing</option>
          <option>CoreJava</option>
          <option>Computer Basics</option>
          <option>Android</option>
          <option>Advanced Java</option>
          <option>Node JS</option>
          <option>React JS</option>
          <option>Python</option>
          <option>Digital Marketing</option>
          <option>PHP</option>
          <option>Other</option>
        </select>
        {course === "Other" && (
          <>
            <label>Course</label>
            <input type="text" placeholder="Enter course name" />
          </>
        )}


        <h4>How did you come to know about us?</h4>

        <div>
          <label><input type="radio" name="source" value="google" onChange={(e) => setfriendInput(e.target.value)}
          /> Google
          </label>

          <label> <input type="radio" name="source" value="instagram" onChange={(e) => setfriendInput(e.target.value)}
          /> Instagram
          </label>

          <label><input type="radio" name="source" value="linkdin" onChange={(e) => setfriendInput(e.target.value)}
          /> Linkdin
          </label>

          <label><input type="radio" name="source" value="tpo" onChange={(e) => setfriendInput(e.target.value)}
          /> College TPO
          </label>

          <label><input type="radio" name="source" value="friend" onChange={(e) => setfriendInput(e.target.value)}
          /> Friend
          </label>

          {friendInput === "friend" && (
            <>
              <label>Friend Name</label>
              <input type="text" placeholder="Enter Your Friend Name" />
            </>
          )}
        </div>
        <label>
          <Switch
            checked={checked}
            onChange={handleChange}
            slotProps={{ input: { 'aria-label': 'controlled' } }}

          />
          <p>By clicking submit, you agree to our <span>Terms & Conditions</span></p>
        </label>

        {showPopup && (
          <div className="popBox">
            <div className="box">
              <h2>Terms & Conditions</h2>
                <button className="popup-cross" onClick={() => setShowPopup(false)}
              >
                &times;
              </button>
              <h3>You agree to the following:</h3>
              <p>You have understood the course content.
                You have understood the course duration.
                You have cleared all your doubts regarding the course, the content, and the duration.
                Fees once paid is not refundable.
                In case of uninformed leave, I will not be eligible for a backup.
                7 days or more of leave without prior permission would result in termination of registration.</p>

              <button onClick={() => {
                setShowPopup(false);
                setChecked(true);
                setAgreed(true);
              }} >I Agree </button>

              <button onClick={() => {
                setShowPopup(false);
                setChecked(false);
              }}>Close</button>
            </div>
          </div>
        )}
        <button disabled={agreed === false}>Register</button>

      </form>
    </>
  );
};

export default App;


