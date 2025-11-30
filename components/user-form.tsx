'use client';

import { useState } from 'react';

type FormField = {
  name: string;
  label: string;
  type: 'text' | 'select';
  required: boolean;
  placeholder?: string;
  options?: Array<{ value: string; label: string }>;
};

type UserFormProps = {
  title: string;
  fields: FormField[];
  onSubmit?: (data: Record<string, string>) => void;
};

export const UserForm = ({ title, fields, onSubmit }: UserFormProps) => {
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedData, setSubmittedData] = useState<Record<string, string> | null>(null);

  const handleChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitted(true);
    setSubmittedData({ ...formData });
    
    // Send form data back to chat
    if (onSubmit) {
      onSubmit(formData);
    }
  };

  if (isSubmitted && submittedData) {
    return (
      <div className="form-card">
        <div className="form-header">
          <span className="form-icon">✅</span>
          <h3>Form Submitted Successfully!</h3>
        </div>
        <div className="form-results">
          {fields.map(field => (
            <div key={field.name} className="form-result-item">
              <span className="result-label">{field.label}:</span>
              <span className="result-value">
                {field.type === 'select' 
                  ? field.options?.find(opt => opt.value === submittedData[field.name])?.label || submittedData[field.name]
                  : submittedData[field.name]}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="form-card">
      <div className="form-header">
        <span className="form-icon">📝</span>
        <h3>{title}</h3>
      </div>
      <form onSubmit={handleSubmit} className="user-form">
        {fields.map(field => (
          <div key={field.name} className="form-field">
            <label htmlFor={field.name} className="form-label">
              {field.label}
              {field.required && <span className="required">*</span>}
            </label>
            {field.type === 'text' ? (
              <input
                id={field.name}
                type="text"
                value={formData[field.name] || ''}
                onChange={(e) => handleChange(field.name, e.target.value)}
                placeholder={field.placeholder}
                required={field.required}
                className="form-input"
              />
            ) : field.type === 'select' ? (
              <select
                id={field.name}
                value={formData[field.name] || ''}
                onChange={(e) => handleChange(field.name, e.target.value)}
                required={field.required}
                className="form-select"
              >
                <option value="">Select {field.label.toLowerCase()}</option>
                {field.options?.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            ) : null}
          </div>
        ))}
        <button type="submit" className="form-submit-button">
          Submit
        </button>
      </form>
    </div>
  );
};


