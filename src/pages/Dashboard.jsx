import React, { useEffect, useState } from 'react'

export default function Dashboard() {
  const [userData, setUserData] = useState(null)
  const [enrolledCourses, setEnrolledCourses] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // const token = localStorage.getItem('token')
        // const response = await fetch(`${import.meta.env.VITE_API_URL}/dashboard`, {
        //   headers: { 'Authorization': `Bearer ${token}` }
        // })
        // const data = await response.json()
        // Mock data
        setUserData({
          name: 'John Student',
          email: 'john@example.com',
          joinDate: '2024-01-15'
        })
        setEnrolledCourses([
          { id: 1, title: 'React Basics', progress: 60 },
          { id: 2, title: 'JavaScript Advanced', progress: 40 }
        ])
      } catch (error) {
        console.error('Error fetching dashboard:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchDashboardData()
  }, [])

  if (loading) return <div>Loading dashboard...</div>

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Welcome, {userData?.name}</h1>
        <p>Email: {userData?.email}</p>
        <p>Member since: {userData?.joinDate}</p>
      </div>
      
      <section className="enrolled-courses">
        <h2>Your Enrolled Courses</h2>
        <div className="courses-list">
          {enrolledCourses.map(course => (
            <div key={course.id} className="course-item">
              <h3>{course.title}</h3>
              <div className="progress-bar">
                <div className="progress" style={{ width: `${course.progress}%` }}>
                  {course.progress}%
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
