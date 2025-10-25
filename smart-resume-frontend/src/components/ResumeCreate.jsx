import React, { useState } from "react";
import jsPDF from "jspdf";

function ResumeCreate() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    summary: "",
    skills: "",
  });

  const [experiences, setExperiences] = useState([{ company: "", role: "", duration: "" }]);
  const [education, setEducation] = useState([{ degree: "", institution: "", year: "" }]);
  const [internships, setInternships] = useState([{ organization: "", role: "", period: "" }]);
  const [projects, setProjects] = useState([{ title: "", description: "" }]);
  const [courses, setCourses] = useState([{ name: "", platform: "" }]);
  const [languages, setLanguages] = useState([{ name: "" }]);

  const handleFormChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleInputChange = (index, field, value, state, setState) => {
    const list = [...state];
    list[index][field] = value;
    setState(list);
  };

  const addField = (state, setState, emptyObj) => {
    setState([...state, emptyObj]);
  };

  const removeField = (index, state, setState) => {
    const list = [...state];
    list.splice(index, 1);
    setState(list);
  };

  const generatePDF = () => {
    const doc = new jsPDF();
    doc.text(`Name: ${form.name}`, 20, 20);
    doc.text(`Email: ${form.email}`, 20, 30);
    doc.text("Summary:", 20, 40);
    doc.text(form.summary, 20, 50);
    doc.text(`Skills: ${form.skills}`, 20, 70);
    doc.text("Experience:", 20, 80);
    experiences.forEach((exp, index) => {
      doc.text(`${index + 1}. ${exp.role} at ${exp.company} (${exp.duration})`, 25, 90 + index * 10);
    });
    doc.save("resume.pdf");
  };

  return (
    <div className="resume-create">
      <form>
        {/* Personal Information Section */}
        <div className="card border-0 shadow-sm mb-4">
          <div className="card-header bg-primary text-white py-3">
            <h3 className="mb-0 fs-5">
              <i className="bi bi-person-fill me-2"></i>
              Personal Information
            </h3>
          </div>
          <div className="card-body p-4">
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label fw-semibold">
                  <i className="bi bi-person me-1 text-primary"></i>
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  className="form-control form-control-lg"
                  placeholder="John Doe"
                  value={form.name}
                  onChange={handleFormChange}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label fw-semibold">
                  <i className="bi bi-envelope me-1 text-primary"></i>
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  className="form-control form-control-lg"
                  placeholder="john.doe@example.com"
                  value={form.email}
                  onChange={handleFormChange}
                />
              </div>
              <div className="col-12">
                <label className="form-label fw-semibold">
                  <i className="bi bi-file-text me-1 text-primary"></i>
                  Professional Summary
                </label>
                <textarea
                  name="summary"
                  className="form-control"
                  rows="4"
                  placeholder="Write a brief summary about your professional background and career goals..."
                  value={form.summary}
                  onChange={handleFormChange}
                />
              </div>
              <div className="col-12">
                <label className="form-label fw-semibold">
                  <i className="bi bi-code-slash me-1 text-primary"></i>
                  Skills
                </label>
                <input
                  type="text"
                  name="skills"
                  className="form-control"
                  placeholder="Java, JavaScript, React, Node.js, Spring Boot"
                  value={form.skills}
                  onChange={handleFormChange}
                />
                <div className="form-text">Separate skills with commas</div>
              </div>
            </div>
          </div>
        </div>

        {/* Experience Section */}
        <div className="card border-0 shadow-sm mb-4">
          <div className="card-header bg-success text-white py-3">
            <h3 className="mb-0 fs-5">
              <i className="bi bi-briefcase-fill me-2"></i>
              Work Experience
            </h3>
          </div>
          <div className="card-body p-4">
            {experiences.map((exp, i) => (
              <div key={i} className="section-block border rounded p-3 mb-3 bg-light position-relative">
                {experiences.length > 1 && (
                  <button
                    type="button"
                    className="btn btn-sm btn-danger position-absolute top-0 end-0 m-2"
                    onClick={() => removeField(i, experiences, setExperiences)}
                  >
                    <i className="bi bi-trash"></i>
                  </button>
                )}
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label fw-semibold small">Company</label>
                    <input
                      className="form-control"
                      placeholder="Company Name"
                      value={exp.company}
                      onChange={(e) => handleInputChange(i, "company", e.target.value, experiences, setExperiences)}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold small">Role</label>
                    <input
                      className="form-control"
                      placeholder="Job Title"
                      value={exp.role}
                      onChange={(e) => handleInputChange(i, "role", e.target.value, experiences, setExperiences)}
                    />
                  </div>
                  <div className="col-md-12">
                    <label className="form-label fw-semibold small">Duration</label>
                    <input
                      className="form-control"
                      placeholder="Jan 2023 - Present"
                      value={exp.duration}
                      onChange={(e) => handleInputChange(i, "duration", e.target.value, experiences, setExperiences)}
                    />
                  </div>
                </div>
              </div>
            ))}
            <button
              type="button"
              className="btn btn-outline-success"
              onClick={() => addField(experiences, setExperiences, { company: "", role: "", duration: "" })}
            >
              <i className="bi bi-plus-circle me-2"></i>
              Add Experience
            </button>
          </div>
        </div>

        {/* Education Section */}
        <div className="card border-0 shadow-sm mb-4">
          <div className="card-header bg-info text-white py-3">
            <h3 className="mb-0 fs-5">
              <i className="bi bi-mortarboard-fill me-2"></i>
              Education
            </h3>
          </div>
          <div className="card-body p-4">
            {education.map((edu, i) => (
              <div key={i} className="section-block border rounded p-3 mb-3 bg-light position-relative">
                {education.length > 1 && (
                  <button
                    type="button"
                    className="btn btn-sm btn-danger position-absolute top-0 end-0 m-2"
                    onClick={() => removeField(i, education, setEducation)}
                  >
                    <i className="bi bi-trash"></i>
                  </button>
                )}
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label fw-semibold small">Degree</label>
                    <input
                      className="form-control"
                      placeholder="Bachelor of Technology"
                      value={edu.degree}
                      onChange={(e) => handleInputChange(i, "degree", e.target.value, education, setEducation)}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold small">Institution</label>
                    <input
                      className="form-control"
                      placeholder="University Name"
                      value={edu.institution}
                      onChange={(e) => handleInputChange(i, "institution", e.target.value, education, setEducation)}
                    />
                  </div>
                  <div className="col-md-12">
                    <label className="form-label fw-semibold small">Year</label>
                    <input
                      className="form-control"
                      placeholder="2020 - 2024"
                      value={edu.year}
                      onChange={(e) => handleInputChange(i, "year", e.target.value, education, setEducation)}
                    />
                  </div>
                </div>
              </div>
            ))}
            <button
              type="button"
              className="btn btn-outline-info"
              onClick={() => addField(education, setEducation, { degree: "", institution: "", year: "" })}
            >
              <i className="bi bi-plus-circle me-2"></i>
              Add Education
            </button>
          </div>
        </div>

        {/* Internships Section */}
        <div className="card border-0 shadow-sm mb-4">
          <div className="card-header bg-warning text-dark py-3">
            <h3 className="mb-0 fs-5">
              <i className="bi bi-building me-2"></i>
              Internships
            </h3>
          </div>
          <div className="card-body p-4">
            {internships.map((intern, i) => (
              <div key={i} className="section-block border rounded p-3 mb-3 bg-light position-relative">
                {internships.length > 1 && (
                  <button
                    type="button"
                    className="btn btn-sm btn-danger position-absolute top-0 end-0 m-2"
                    onClick={() => removeField(i, internships, setInternships)}
                  >
                    <i className="bi bi-trash"></i>
                  </button>
                )}
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label fw-semibold small">Organization</label>
                    <input
                      className="form-control"
                      placeholder="Organization Name"
                      value={intern.organization}
                      onChange={(e) => handleInputChange(i, "organization", e.target.value, internships, setInternships)}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold small">Role</label>
                    <input
                      className="form-control"
                      placeholder="Intern Position"
                      value={intern.role}
                      onChange={(e) => handleInputChange(i, "role", e.target.value, internships, setInternships)}
                    />
                  </div>
                  <div className="col-md-12">
                    <label className="form-label fw-semibold small">Period</label>
                    <input
                      className="form-control"
                      placeholder="Summer 2023"
                      value={intern.period}
                      onChange={(e) => handleInputChange(i, "period", e.target.value, internships, setInternships)}
                    />
                  </div>
                </div>
              </div>
            ))}
            <button
              type="button"
              className="btn btn-outline-warning"
              onClick={() => addField(internships, setInternships, { organization: "", role: "", period: "" })}
            >
              <i className="bi bi-plus-circle me-2"></i>
              Add Internship
            </button>
          </div>
        </div>

        {/* Projects Section */}
        <div className="card border-0 shadow-sm mb-4">
          <div className="card-header bg-secondary text-white py-3">
            <h3 className="mb-0 fs-5">
              <i className="bi bi-folder-fill me-2"></i>
              Projects
            </h3>
          </div>
          <div className="card-body p-4">
            {projects.map((proj, i) => (
              <div key={i} className="section-block border rounded p-3 mb-3 bg-light position-relative">
                {projects.length > 1 && (
                  <button
                    type="button"
                    className="btn btn-sm btn-danger position-absolute top-0 end-0 m-2"
                    onClick={() => removeField(i, projects, setProjects)}
                  >
                    <i className="bi bi-trash"></i>
                  </button>
                )}
                <div className="row g-3">
                  <div className="col-12">
                    <label className="form-label fw-semibold small">Project Title</label>
                    <input
                      className="form-control"
                      placeholder="Smart Resume Builder"
                      value={proj.title}
                      onChange={(e) => handleInputChange(i, "title", e.target.value, projects, setProjects)}
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label fw-semibold small">Description</label>
                    <textarea
                      className="form-control"
                      rows="3"
                      placeholder="Describe your project and technologies used..."
                      value={proj.description}
                      onChange={(e) => handleInputChange(i, "description", e.target.value, projects, setProjects)}
                    />
                  </div>
                </div>
              </div>
            ))}
            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={() => addField(projects, setProjects, { title: "", description: "" })}
            >
              <i className="bi bi-plus-circle me-2"></i>
              Add Project
            </button>
          </div>
        </div>

        {/* Courses Section */}
        <div className="card border-0 shadow-sm mb-4">
          <div className="card-header bg-dark text-white py-3">
            <h3 className="mb-0 fs-5">
              <i className="bi bi-book-fill me-2"></i>
              Courses & Certifications
            </h3>
          </div>
          <div className="card-body p-4">
            {courses.map((course, i) => (
              <div key={i} className="section-block border rounded p-3 mb-3 bg-light position-relative">
                {courses.length > 1 && (
                  <button
                    type="button"
                    className="btn btn-sm btn-danger position-absolute top-0 end-0 m-2"
                    onClick={() => removeField(i, courses, setCourses)}
                  >
                    <i className="bi bi-trash"></i>
                  </button>
                )}
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label fw-semibold small">Course Name</label>
                    <input
                      className="form-control"
                      placeholder="Full Stack Java Development"
                      value={course.name}
                      onChange={(e) => handleInputChange(i, "name", e.target.value, courses, setCourses)}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold small">Platform</label>
                    <input
                      className="form-control"
                      placeholder="Udemy, Coursera, etc."
                      value={course.platform}
                      onChange={(e) => handleInputChange(i, "platform", e.target.value, courses, setCourses)}
                    />
                  </div>
                </div>
              </div>
            ))}
            <button
              type="button"
              className="btn btn-outline-dark"
              onClick={() => addField(courses, setCourses, { name: "", platform: "" })}
            >
              <i className="bi bi-plus-circle me-2"></i>
              Add Course
            </button>
          </div>
        </div>

        {/* Languages Section */}
        <div className="card border-0 shadow-sm mb-4">
          <div className="card-header bg-danger text-white py-3">
            <h3 className="mb-0 fs-5">
              <i className="bi bi-translate me-2"></i>
              Languages
            </h3>
          </div>
          <div className="card-body p-4">
            {languages.map((lang, i) => (
              <div key={i} className="section-block border rounded p-3 mb-3 bg-light position-relative">
                {languages.length > 1 && (
                  <button
                    type="button"
                    className="btn btn-sm btn-danger position-absolute top-0 end-0 m-2"
                    onClick={() => removeField(i, languages, setLanguages)}
                  >
                    <i className="bi bi-trash"></i>
                  </button>
                )}
                <div className="row g-3">
                  <div className="col-12">
                    <label className="form-label fw-semibold small">Language</label>
                    <input
                      className="form-control"
                      placeholder="English, Hindi, etc."
                      value={lang.name}
                      onChange={(e) => handleInputChange(i, "name", e.target.value, languages, setLanguages)}
                    />
                  </div>
                </div>
              </div>
            ))}
            <button
              type="button"
              className="btn btn-outline-danger"
              onClick={() => addField(languages, setLanguages, { name: "" })}
            >
              <i className="bi bi-plus-circle me-2"></i>
              Add Language
            </button>
          </div>
        </div>

        {/* Submit Button */}
        <div className="text-center mt-4">
          <button
            type="button"
            className="btn btn-primary btn-lg px-5 py-3 shadow-lg"
            onClick={generatePDF}
          >
            <i className="bi bi-download me-2"></i>
            Download Resume as PDF
          </button>
        </div>
      </form>
    </div>
  );
}

export default ResumeCreate;
