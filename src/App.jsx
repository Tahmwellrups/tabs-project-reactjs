import { useEffect, useState } from 'react'
import Loading from './Loading'
import JobInfo from './JobInfo'
import BtnContainer from './BtnContainer'

const url = 'https://www.course-api.com/react-tabs-project'

const App = () => {
  const [jobs, setJobs] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [currentItem, setCurrentItem] = useState(0)

  const fetchJobs = async () => {
    try {
      const response = await fetch(url)      
      const jobs = await response.json()
      setJobs(jobs)
    } catch (error) {
      console.log("Error:", error)
    }
    setIsLoading(false)
  }

  useEffect(() => {
    fetchJobs()
  }, [])  

  if(isLoading) {
    return <Loading />
  }
  console.log("Jobs:", jobs);
  
  return (
    <section className="jobs-center">
      <BtnContainer jobs={jobs} currentItem={currentItem} setCurrentItem={setCurrentItem}/>
      <JobInfo jobs={jobs} currentItem={currentItem} />
    </section>
  )
}
export default App
