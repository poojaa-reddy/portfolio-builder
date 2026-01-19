// import React, { useRef } from 'react';

// const TemplateOne = ({ data }) => {
//   return (
//     <div style={{ display: 'flex', fontFamily: 'sans-serif' }}>
//       {/* LEFT SIDE: CONTACT & SKILLS */}
//       <div style={{ backgroundColor: '#e2e8f0', padding: '20px', width: '30%', borderRight: '2px solid #ccc' }}>
//         {data.photo && (
//           <img
//             src={data.photo}
//             alt="Profile"
//             style={{ borderRadius: '50%', width: '120px', height: '120px', objectFit: 'cover', margin: 'auto' }}
//           />
//         )}
//         <h3>Contact:</h3>
//         <p>Phone: {data.phone}</p>
//         <p>Email: {data.email}</p>
//         <p>Location: {data.location}</p>
//         <p>LinkedIn: {data.linkedin}</p>

//         <h3>Key Skills:</h3>
//         <ul>
//           {data.keySkills?.split(',').map((skill, i) => (
//             <li key={i}>{skill.trim()}</li>
//           ))}
//         </ul>

//         <h3>Language:</h3>
//         <ul>
//           {data.language?.split(',').map((language, i) => (
//             <li key={i}>{language.trim()}</li>
//           ))}
//         </ul>
//       </div>

//       {/* RIGHT SIDE: PROFILE, EDUCATION, EXPERIENCE */}
//       <div style={{ padding: '20px', width: '70%' }}>
//         <h1>{data.name}</h1>
//         <h3 style={{ fontWeight: 'normal'}}>{data.role}</h3>

//         <h3>Profile Summary:</h3>
//         <p style={{whiteSpace:'pre-line'}}>{data.about}</p>

//         <h3>Education:</h3>
//         {data.education?.map((edu, idx) => (
//           <div key={idx}>
//             <p style={{whiteSpace:'pre-line',fontWeight:'bold'}}>{edu.college}</p>
//             <p>{edu.location}</p>
//             <p>{edu.years}</p>
//             <p>{edu.field}</p>
//           </div>
//         ))}

//         <h3>Projects:</h3>
//         {data.projects?.map((proj, idx) => (
//           <div key={idx}>
//             <strong>{proj.title}</strong>
//             <p style={{whiteSpace:'pre-line'}}>{proj.summary}</p>
//             {/* <p>{exp.years}</p>
//             <p>{exp.description}</p> */}
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default TemplateOne;

import React, { useRef } from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const TemplateOne = ({ data }) => {
  const printRef = useRef();

  const handleDownloadPDF = async () => {
    const canvas = await html2canvas(printRef.current);
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'pt',
      format: 'a4',
    });
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save(`${data.name}_CV.pdf`);
  };

  return (
    <div>
      <div ref={printRef} style={{ display: 'flex', fontFamily: 'sans-serif' }}>
        {/* LEFT SIDE: CONTACT & SKILLS */}
        <div style={{ backgroundColor: '#e2e8f0', padding: '20px', width: '30%', borderRight: '2px solid #ccc' }}>
          {data.photo && (
            <img
              src={data.photo}
              alt="Profile"
              style={{ borderRadius: '50%', width: '120px', height: '120px', objectFit: 'cover', margin: 'auto' }}
            />
          )}
          <h3>Contact:</h3>
          <p>Phone: {data.phone}</p>
          <p>Email: {data.email}</p>
          <p>Location: {data.location}</p>
          <p>LinkedIn: {data.linkedin}</p>

          <h3>Key Skills:</h3>
          <ul>
            {data.keySkills?.split(',').map((skill, i) => (
              <li key={i}>{skill.trim()}</li>
            ))}
          </ul>

          <h3>Language:</h3>
          <ul>
            {data.language?.split(',').map((language, i) => (
              <li key={i}>{language.trim()}</li>
            ))}
          </ul>
        </div>

        {/* RIGHT SIDE: PROFILE, EDUCATION, EXPERIENCE */}
        <div style={{ padding: '20px', width: '70%' }}>
          <h1>{data.name}</h1>
          <h2 style={{ fontWeight: 'normal' }}>{data.role}</h2>

          <h3>Profile Summary:</h3>
          <p style={{ whiteSpace: 'pre-line' }}>{data.about}</p>

          <h3>Education:</h3>
          {data.education?.map((edu, idx) => (
            <div key={idx}>
              <p style={{whiteSpace:'pre-line',fontWeight:'bold'}}>{edu.college}</p>
              <p>{edu.location}</p>
              <p>{edu.years}</p>
              <p>{edu.field}</p>
            </div>
          ))}

          <h3>Projects:</h3>
          {data.projects?.map((proj, idx) => (
            <div key={idx}>
              <strong>{proj.title}</strong>
              <p style={{whiteSpace:'pre-line'}}>{proj.summary}</p>
              {/* <p>{exp.years}</p>
              <p>{exp.description}</p> */}
            </div>
          ))}
        </div>
      </div>

      <button onClick={handleDownloadPDF} style={{ marginTop: '20px' }}>Download as PDF</button>
    </div>
  );
};

export default TemplateOne;