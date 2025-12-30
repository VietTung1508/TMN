import {Navigate, Route, Routes} from 'react-router-dom'
import Login from './pages/auth/Login'
import {Toaster} from 'sonner'
import Layout from './components/layout/Layout'
import Dashboard from './pages/authenticated/dashboard/Dashboard'
import Users from './pages/authenticated/user/Users'
import ProjectDetail from './pages/authenticated/Project/ProjectDetail'
import SprintDetail from './pages/authenticated/sprint/SprintDetail'
import Projects from './pages/authenticated/Project/Projects'
import Sprint from './pages/authenticated/sprint/Sprint'
import Register from './pages/auth/Register'
import Tasks from './pages/authenticated/task/Tasks'
import TaskDetails from './pages/authenticated/task/TaskDetail'
import Notification from './pages/authenticated/notification/Notification'

function App() {
  return (
    <main className='w-full min-h-screen bg-[#f3f4f6]'>
      <Routes>
        <Route element={<Layout />}>
          <Route path='/*' element={<div>404</div>} />
          <Route path='/' element={<Navigate to='/dashboard' />} />
          <Route path='/dashboard' element={<Dashboard />} />
          <Route path='/task' element={<Tasks />} />
          <Route path='/member' element={<Users />} />
          <Route path='/task/:id' element={<TaskDetails />} />
          <Route path='/projects' element={<Projects />} />
          <Route path='/projects/:id' element={<ProjectDetail />} />
          <Route path='/sprint' element={<Sprint />} />
          <Route path='/sprint/:id' element={<SprintDetail />} />
          <Route path='/notification' element={<Notification />} />
        </Route>

        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
      </Routes>

      <Toaster richColors />
    </main>
  )
}

export default App
