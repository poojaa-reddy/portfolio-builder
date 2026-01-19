import React, { useState } from 'react';
import Form from './components/Form';
import Preview from './components/Preview';
import TemplateSelector from './components/TemplateSelector';
import TemplateOne from './templates/TemplateOne';
import './styles.css';

function App() {
  const [formData, setFormData] = useState({
   
    name: '',
    role: '',
    about: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    photo: '',
    keySkills: '',
    language: '',
    edu1_college: '',
    edu1_location: '',
    edu1_years: '',
    edu1_field: '',
    edu2_college: '',
    edu2_location: '',
    edu2_years: '',
    edu2_field: '',
    exp_title: '',
    exp_location: '',
    exp_years: '',
    exp_description: ''
  });

  const [template, setTemplate] = useState('template1');

  return (
    <div className="app-container">
      <div className="left-pane">
        <TemplateSelector selected={template} onSelect={setTemplate} />
        <Form formData={formData} setFormData={setFormData} />
      </div>
      {/* <div className="right-pane">
        <Preview formData={formData} selectedTemplate={template} />
      </div> */}
 <TemplateOne
        data={{
          ...formData,
          education: [
            {
              college: formData.edu1_college,
              location: formData.edu1_location,
              years: formData.edu1_years,
              field: formData.edu1_field
            },
            {
              college: formData.edu2_college,
              location: formData.edu2_location,
              years: formData.edu2_years,
              field: formData.edu2_field
            }
          ],
          projects: [
            {
              title: formData.proj_title,
              summary: formData.proj_summary
            //   years: formData.exp_years,
            //   description: formData.exp_description
             }
          ]
        }}
      />
//     </div>
  );
}

export default App;

// import React, { useState } from 'react';
// import Form from './components/Form';
// import TemplateOne from './templates/TemplateOne';

// export default function App() {
//   const [formData, setFormData] = useState({
//     name: '',
//     role: '',
//     about: '',
//     email: '',
//     phone: '',
//     address: '',
//     linkedin: '',
//     photo: '',
//     keySkills: '',
//     techSkills: '',
//     edu1_degree: '',
//     edu1_location: '',
//     edu1_years: '',
//     edu1_field: '',
//     edu2_degree: '',
//     edu2_location: '',
//     edu2_years: '',
//     edu2_field: '',
//     exp_title: '',
//     exp_location: '',
//     exp_years: '',
//     exp_description: ''
//   });

//   return (
//     <div style={{ display: 'flex', gap: '20px' }}>
//       {/* LEFT SIDE FORM */}
//       <Form formData={formData} setFormData={setFormData} />

//       {/* RIGHT SIDE PREVIEW */}
//       <TemplateOne
//         data={{
//           ...formData,
//           education: [
//             {
//               degree: formData.edu1_degree,
//               location: formData.edu1_location,
//               years: formData.edu1_years,
//               field: formData.edu1_field
//             },
//             {
//               degree: formData.edu2_degree,
//               location: formData.edu2_location,
//               years: formData.edu2_years,
//               field: formData.edu2_field
//             }
//           ],
//           experience: [
//             {
//               title: formData.exp_title,
//               location: formData.exp_location,
//               years: formData.exp_years,
//               description: formData.exp_description
//             }
//           ]
//         }}
//       />
//     </div>
//   );
// }