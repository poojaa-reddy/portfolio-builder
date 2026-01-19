import React from 'react';

export default function TemplateSelector({ selected, onSelect }) {
  return (
    <div>
      <h4>Select a Template</h4>
      <select value={selected} onChange={(e) => onSelect(e.target.value)}>
        <option value="template1">Template One</option>
        <option value="template2">Template Two</option>
      </select>
    </div>
  );
}