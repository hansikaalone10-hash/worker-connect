import { useEffect, useState } from "react";
import { db } from "../firebase";
import { ref, onValue } from "firebase/database";

function Jobs() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const jobsRef = ref(db, "jobs");

    onValue(jobsRef, (snapshot) => {
      const data = snapshot.val();

      if (data) {
        const jobsArray = Object.keys(data).map((key) => ({
          id: key,
          ...data[key],
        }));

        setJobs(jobsArray);
      }
    });
  }, []);

  return (
    <div style={{ padding: "30px" }}>
      <h1>Available Jobs</h1>

      {jobs.map((job) => (
        <div
          key={job.id}
          style={{
            border: "1px solid gray",
            padding: "10px",
            marginBottom: "10px",
          }}
        >
          <h3>{job.title}</h3>
          <p>Location: {job.location}</p>
          <p>Wage: ₹{job.wage}</p>
          <p>{job.description}</p>

          <button>Apply</button>
        </div>
      ))}
    </div>
  );
}

export default Jobs;