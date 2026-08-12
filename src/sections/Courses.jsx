import React from 'react';
import { useNavigate } from 'react-router-dom';
import CoursesCatalog from './Courses/CoursesCatalog';

export default function Courses() {
  const navigate = useNavigate();

  return (
    <div style={{ flex: 1, width: '100%', boxSizing: 'border-box' }}>
      <CoursesCatalog onSelectCourse={(id) => navigate('/courses/details')} />
    </div>
  );
}