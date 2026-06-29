import React, { useEffect, useState } from 'react'
import CourseCard from '../components/CourseCard'

export default function Home() {
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Fetch courses from API
    const fetchCourses = async () => {
      try {
        // const response = await fetch(`${import.meta.env.VITE_API_URL}/courses`)
        // const data = await response.json()
        // setCourses(data)
        // Mock data for now
        setCourses([
          { id: 1, title: 'React Basics', description: 'Learn React fundamentals', instructor: 'John Doe', rating: 4.5, image: '/course1.jpg' },
          { id: 2, title: 'Advanced JavaScript', description: 'Master advanced JS concepts', instructor: 'Jane Smith', rating: 4.8, image: '/course2.jpg' }
        ])
      } catch (error) {
        console.error('Error fetching courses:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchCourses()
  }, [])

  return (
    <div className="home-page">
      <section className="hero">
        <h1>Welcome to Our Learning Platform</h1>
        <p>Discover thousands of courses to expand your skills</p>
      </section>
      
      <section className="courses-section">
        <h2>Featured Courses</h2>
        {loading ? (
          <p>Loading courses...</p>
        ) : (
          <div className="courses-grid">
            {courses.map(course => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
