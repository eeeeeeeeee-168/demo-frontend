import React from 'react'

export default function CourseCard({ course }) {
  return (
    <div className="course-card">
      <div className="course-image">
        <img src={course.image || '/placeholder.jpg'} alt={course.title} />
      </div>
      <div className="course-content">
        <h3>{course.title}</h3>
        <p>{course.description}</p>
        <div className="course-meta">
          <span className="instructor">{course.instructor}</span>
          <span className="rating">⭐ {course.rating}</span>
        </div>
        <button className="enroll-btn">Enroll Now</button>
      </div>
    </div>
  )
}
