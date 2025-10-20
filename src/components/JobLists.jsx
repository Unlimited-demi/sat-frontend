"use client"

import { useEffect, useState } from "react"
import { FaRegEye } from "react-icons/fa6";
import { getJobListing } from "../api";
import { getJobResults } from "../api";



const JobListingPage = () => {
    const [selectedJob, setSelectedJob] = useState(null)
    const [jobListing, setJobListing] = useState(null)
    const [jobResult, setJobResult] = useState(null)
    const [loadingResult, setLoadingResult] = useState(false);

    // Mock jobs data
    const jobs = [
        {
            job_id: "JOB-001",
            name: "True Color Lagos",
            type: "True Color",
            status: "Completed",
            date: "2025-10-18",
            details: {
                region: "Lagos, Nigeria",
                lat: 6.5244,
                lon: 3.3792,
                startDate: "2025-10-10",
                endDate: "2025-10-18",
                outputUrl: "https://example.com/image1.png",
            },
        },
        {
            job_id: "JOB-002",
            name: "NDVI Kaduna",
            type: "NDVI",
            status: "Processing",
            date: "2025-10-19",
            details: {
                region: "Kaduna, Nigeria",
                lat: 10.5105,
                lon: 7.4165,
                startDate: "2025-10-12",
                endDate: "2025-10-19",
                outputUrl: null,
            },
        },
        {
            job_id: "JOB-003",
            name: "Temporal Analysis Abuja",
            type: "Temporal List",
            status: "Queued",
            date: "2025-10-20",
            details: {
                region: "Abuja, Nigeria",
                lat: 9.0765,
                lon: 7.3986,
                startDate: "2025-10-10",
                endDate: "2025-10-20",
                outputUrl: null,
            },
        },
    ]

    useEffect(() => {
        getJobListing()
            .then(res => (setJobListing(res.json())))
            .catch((err) => console.error(err))

    }, [])

    // Fetch job details when a job is selected
    const handleViewJob = async (job) => {
        setSelectedJob(job);
        setLoadingResult(true);
        try {
            const res = await getJobResults(job.job_id);
            setJobResult(res.data);
        } catch (err) {
            console.error("Error fetching job result:", err);
            setJobResult(null);
        } finally {
            setLoadingResult(false);
        }
    };





  return (
    <div className="text-white h-screen font-sans overflow-hidden flex flex-col relative">
      {/* Decorative overlay */}
      <div
        className="absolute"
        style={{
          width: "1175px",
          height: "398.87px",
          right: "0px",
          bottom: "-29.87px",
          background: "#FFFFFF",
          opacity: 0.1,
          borderRadius: "12px",
          pointerEvents: "none",
        }}
      ></div>

      {/* Header */}
      <header className="text-center py-6 flex-shrink-0 z-10">
        <h1 className="text-4xl font-bold text-white mb-2">Processing Jobs</h1>
        <p className="text-gray-300 text-sm">
          Monitor and view your pipeline job history
        </p>
      </header>

      {/* Main layout */}
      <main className="lg:grid-cols-3 gap-8 max-w-6xl mx-auto flex-1 px-6 pb-6 overflow-hidden relative z-10 w-full">
        {/* Job Table */}
        <div className="bg-gray-900/80 backdrop-blur-sm p-4 rounded-lg overflow-y-auto scrollbar-transparent w-full">
          <h2 className="text-lg font-semibold text-white mb-4">Job List</h2>
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-gray-700 text-gray-400">
                <th className="py-2 px-2">Job ID</th>
                <th className="py-2 px-2">Type</th>
                <th className="py-2 px-2">Status</th>
                <th className="py-2 px-2 text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {(jobListing||jobs).map((job) => (
                <tr
                  key={job.job_id}
                  className="border-b border-gray-800 hover:bg-gray-800/60 transition-colors"
                >
                  <td className="py-2 px-2">{job.job_id}</td>
                  <td className="py-2 px-2 text-gray-300">{job.type}</td>
                  <td
                    className={`py-2 px-2 font-medium ${
                      job.status === "Completed"
                        ? "text-green-400"
                        : job.status === "Processing"
                        ? "text-yellow-400"
                        : "text-gray-400"
                    }`}
                  >
                    {job.status}
                  </td>
                  <td className="py-2 px-2 text-center">
                    <button onClick={() => handleViewJob(job)}>
                      <FaRegEye className="text-gray-400" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>

      {/* ✅ Modal for Job Result */}
      {selectedJob && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-gray-900 rounded-xl p-6 w-[500px] max-w-[90%] relative">
            <button
              onClick={() => {
                setSelectedJob(null);
                setJobResult(null);
              }}
              className="absolute top-2 right-2 text-gray-400 hover:text-white"
            >
              ✕
            </button>

            <h2 className="text-xl font-semibold mb-4">
              Job Details: {selectedJob.job_id}
            </h2>

            {loadingResult ? (
              <p className="text-gray-400">Loading results...</p>
            ) : jobResult ? (
              <div>
                <p className="text-gray-300 mb-3">
                  <span className="font-semibold text-white">
                    Narrative:
                  </span>{" "}
                  {jobResult.results?.narrative || "No narrative available."}
                </p>

                {jobResult.results?.cog_url && (
                  <div className="mt-2">
                    <p className="text-gray-300 text-sm mb-2">COG URL:</p>
                    <a
                      href={jobResult.results.cog_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-400 underline break-words"
                    >
                      {jobResult.results.cog_url}
                    </a>
                  </div>
                )}
              </div>
            ) : (
              <p className="text-gray-400">No result found for this job.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};



export default JobListingPage
