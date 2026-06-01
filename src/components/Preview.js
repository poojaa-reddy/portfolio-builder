import React from 'react';
import TemplateOne from '../templates/TemplateOne';


export default function Preview({ formData, selectedTemplate }) {
  const renderTemplate = () => {
    switch (selectedTemplate) {
      case 'template1':
        return <TemplateOne data={formData} />;
      
      default:
        return <TemplateOne data={formData} />;
    }
  };

  return <div className="preview">{renderTemplate()}</div>;
}