import { useEffect, useState } from "react";

function App() {
  const [jobs, setJobs] = useState([]);
  const [companyName, setCompanyName] = useState("");
  const [jobTitle, setJobTitle] = useState("");

  const fetchJobs = () => {
    fetch("http://localhost:8080/jobs")
      .then((res) => res.json())
      .then((data) => setJobs(data))
      .catch((err) => console.error("Error fetching jobs:", err));
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const addJob = (e) => {
    e.preventDefault();

    const newJob = {
      companyName: companyName,
      jobTitle: jobTitle,
      status: "APPLIED",
      dateApplied: "2026-04-23",
      applicationLink: ""
    };

    fetch("http://localhost:8080/jobs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newJob)
    })
      .then((res) => res.json())
      .then(() => {
        setCompanyName("");
        setJobTitle("");
        fetchJobs();
      })
      .catch((err) => console.error("Error adding job:", err));
  };

  const updateStatus = (id) => {
    fetch(`http://localhost:8080/jobs/${id}/status?status=INTERVIEW`, {
      method: "PUT"
    })
      .then(() => fetchJobs())
      .catch((err) => console.error(err));
  };
  return (
    <div style={{ padding: "20px" }}>
      <h1>SmartHire Frontend</h1>

      <form onSubmit={addJob}>
        <input
          type="text"
          placeholder="Company Name"
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Job Title"
          value={jobTitle}
          onChange={(e) => setJobTitle(e.target.value)}
          required
        />

        <button type="submit">Add Job</button>
      </form>

      <h2>Job Applications</h2>

      {jobs.length === 0 ? (
        <p>No jobs found</p>
      ) : (
        <ul>
          {jobs.map((job) => (
            <li key={job.id}>
              <strong>{job.companyName}</strong> - {job.jobTitle} - {job.status}

              <button
                onClick={() => updateStatus(job.id)}
                style={{ marginLeft: "10px" }}
              >
                Mark Interview
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;