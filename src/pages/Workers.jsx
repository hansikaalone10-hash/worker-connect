import { useEffect, useState } from "react";
import { db } from "../firebase";
import { ref, onValue } from "firebase/database";

function Workers() {
  const [workers, setWorkers] = useState([]);

  useEffect(() => {
    const workersRef = ref(db, "workers");

    onValue(workersRef, (snapshot) => {
      const data = snapshot.val();

      if (data) {
        const workersArray = Object.keys(data).map((key) => ({
          id: key,
          ...data[key],
        }));

        setWorkers(workersArray);
      }
    });
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Registered Workers</h1>

      {workers.map((worker) => (
        <div
          key={worker.id}
          style={{
            border: "1px solid gray",
            padding: "10px",
            marginBottom: "10px",
          }}
        >
          <h3>{worker.name}</h3>
          <p>Skill: {worker.skill}</p>
          <p>Phone: {worker.phone}</p>
          <p>Wage: ₹{worker.wage}</p>
        </div>
      ))}
    </div>
  );
}

export default Workers;