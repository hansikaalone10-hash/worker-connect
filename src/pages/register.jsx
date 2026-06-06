import { useState } from "react";
import { db } from "../firebase";
import { ref, push } from "firebase/database";

function Register() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [skill, setSkill] = useState("");
  const [wage, setWage] = useState("");

  const handleRegister = () => {
    if (!name || !phone || !skill || !wage) {
      alert("Please fill all fields");
      return;
    }

    push(ref(db, "workers"), {
      name,
      phone,
      skill,
      wage,
    })
      .then(() => {
        alert("Registration Successful!");

        setName("");
        setPhone("");
        setSkill("");
        setWage("");
      })
      .catch((error) => {
        console.error(error);
        alert("Error saving data");
      });
  };

  return (
    <div className="form-container">
      <h2 className="form-title">Worker Registration</h2>

      <input
        type="text"
        placeholder="Full Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Phone Number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />

      <select
        value={skill}
        onChange={(e) => setSkill(e.target.value)}
      >
        <option value="">Select Skill</option>
        <option value="Electrician">Electrician</option>
        <option value="Plumber">Plumber</option>
        <option value="Carpenter">Carpenter</option>
        <option value="Painter">Painter</option>
      </select>

      <input
        type="number"
        placeholder="Daily Wage"
        value={wage}
        onChange={(e) => setWage(e.target.value)}
      />

      <button className="submit-btn" onClick={handleRegister}>
        Register
      </button>
    </div>
  );
}

export default Register;