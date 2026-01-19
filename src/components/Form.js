// import React from 'react';

// export default function Form({ formData, setFormData }) {
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//   };

//   return (
//     <form>
//       <input name="name" value={formData.name} onChange={handleChange} placeholder="Your Name" />
//       <input name="phone" value={formData.role} onChange={handleChange} placeholder="Your Phone" />
//       <input
//   type="text"
//   name="photo"
//   value={formData.photo}
//   onChange={handleChange}
//   placeholder="Paste image URL"
// />
//       <textarea name="about" value={formData.about} onChange={handleChange} placeholder="About You" />
//       <input name="skills" value={formData.skills} onChange={handleChange} placeholder="Skills (comma-separated)" />
//       <textarea name="projects" value={formData.projects} onChange={handleChange} placeholder="Projects or GitHub links" />
//       <input name="social" value={formData.social} onChange={handleChange} placeholder="Social Links" />
//       <input name="email" value={formData.email} onChange={handleChange} placeholder="Email" />
//     </form>
//   );
// }
import React from 'react';

const Form = ({ formData, setFormData }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const photoURL = URL.createObjectURL(file);
      setFormData(prev => ({ ...prev, photo: photoURL }));
    }
  };

  return (
    <form style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '600px', margin: 'auto' }}>
      {/* Personal Info */}
      <input name="name" value={formData.name} onChange={handleChange} placeholder="Full Name" />
      <input name="role" value={formData.role} onChange={handleChange} placeholder="Your Role" />
      {/* <input type="text" name="photo" value={formData.photo} onChange={handleChange} placeholder="Pate Image URL" /> */}
      <div>
        <label htmlFor="photo-upload" style={{ cursor: 'pointer', color: 'blue', textDecoration: 'underline' }}>
          Add Photo
        </label>
        <input
          type="file"
          accept="image/*"
          id="photo-upload"
          onChange={handlePhotoUpload}
          style={{ display: 'none' }}
        />
      </div>
      {formData.photo && (
        <img src={formData.photo} alt="Preview" style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '50%' }} />
      )}

      {/* Contact Info */}
      <input name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone" />
      <input name="email" value={formData.email} onChange={handleChange} placeholder="Email" />
      <input name="location" value={formData.location} onChange={handleChange} placeholder="Location" />
      <input name="linkedin" value={formData.linkedin} onChange={handleChange} placeholder="LinkedIn URL or ID" />

      {/* Profile Summary */}
      <textarea name="about" value={formData.about} onChange={handleChange} placeholder="Profile Summary" />

      {/* Skills */}
      <input name="keySkills" value={formData.keySkills} onChange={handleChange} placeholder="Key Skills (comma-separated)" /> 
      <input name="language" value={formData.language} onChange={handleChange} placeholder="Language (comma-separated)" />

      {/* Education Fields (static for now) */}
      <textarea name="edu1_college" value={formData.edu1_college} onChange={handleChange} placeholder="College 1" rows={2} />
      <input name="edu1_location" value={formData.edu1_location} onChange={handleChange} placeholder="Location" />
      <input name="edu1_years" value={formData.edu1_years} onChange={handleChange} placeholder="Years" />
      <input name="edu1_field" value={formData.edu1_field} onChange={handleChange} placeholder="Field" />

      <textarea name="edu2_college" value={formData.edu2_college} onChange={handleChange} placeholder="College 2" rows={2} />
      <input name="edu2_location" value={formData.edu2_location} onChange={handleChange} placeholder="Location" />
      <input name="edu2_years" value={formData.edu2_years} onChange={handleChange} placeholder="Years" />
      <input name="edu2_field" value={formData.edu2_field} onChange={handleChange} placeholder="Field" />

      {/* Projects */}
      <input name="proj_title" value={formData.proj_title} onChange={handleChange} placeholder="Title (e.g., Title of the project)" />
      <textarea name="proj_summary" value={formData.proj_summary} onChange={handleChange} placeholder="Summary of the project" rows={2}/>
      {/* <input name="exp_years" value={formData.exp_years} onChange={handleChange} placeholder="Years (e.g., 2021 - 2023)" />
      <textarea name="exp_description" value={formData.exp_description} onChange={handleChange} placeholder="Experience Description (bullet points optional)" /> */}
    </form>
  );
};

export default Form;