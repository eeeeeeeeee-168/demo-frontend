import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import VideoPlayer from '../components/VideoPlayer'

export default function CourseDetail() {
  const { courseId } = useParams()
  const [course, setCourse] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        // const response = await fetch(`${import.meta.env.VITE_API_URL}/courses/${courseId}`)
        // const data = await response.json()
        // setCourse(data)
        // Mock data
        setCourse({
          id: courseId,
          title: 'React Basics',
          description: 'Learn React fundamentals including components, state, and props',
          instructor: 'John Doe',
          rating: 4.5,
          students: 1250,
          videos: [
            { id: 1, title: 'Introduction to React', url: '/video1.mp4' },
            { id: 2, title: 'Components and Props', url: '/video2.mp4' }
          ]
        })
      } catch (error) {
        console.error('Error fetching course:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchCourse()
  }, [courseId])

  if (loading) return <div>Loading course details...</div>
  if (!course) return <div>Course not found</div>

  return (
    <div className="course-detail">
      <div className="course-header">
        <h1>{course.title}</h1>
        <p>{course.description}</p>
        <div className="course-info">
          <span>Instructor: {course.instructor}</span>
          <span>Rating: ⭐ {course.rating}</span>
          <span>Students: {course.students}</span>
        </div>
      </div>
      <div className="course-videos">
        <h2>Course Videos</h2>
        {course.videos?.map(video => (
          <VideoPlayer key={video.id} videoUrl={video.url} title={video.title} />
        ))}
      </div>
    </div>
  )
}
