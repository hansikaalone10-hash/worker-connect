import { useState } from "react";
import { db } from "../firebase";
import { ref, push } from "firebase/database";

function PostJob() {
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [wage, setWage] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = () => {
    push(ref(db, "jobs"), {
      title,
      location,
      wage,
      description,
    });

    alert("Job Posted Successfully!");

    setTitle("");
    setLocation("");
    setWage("");
    setDescription("");
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Post a Job</h1>

      <input
        type="text"
        placeholder="Job Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Location"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
      />

      <br /><br />

      <input
        type="number"
        placeholder="Daily Wage"
        value={wage}
        onChange={(e) => setWage(e.target.value)}
      />

      <br /><br />

      <textarea
        placeholder="Job Description"
        rows="5"
        cols="40"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <br /><br />

      <button onClick={handleSubmit}>
        Post Job
      </button>
    </div>
  );
}

export default PostJob;