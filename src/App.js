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

