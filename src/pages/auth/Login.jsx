import {useDispatch, useSelector} from 'react-redux'
import {useForm} from 'react-hook-form'
import {toast} from 'sonner'
import {useEffect, useState} from 'react'
import Textbox from '../../components/Textbox'
import Loading from '../../components/Loader'
import Button from '../../components/Button'
import {useNavigate} from 'react-router-dom'
import {
  setCredentials,
  setRefreshToken,
  setToken,
} from '../../redux/slices/authSlice'
import {useLoginMutation} from '../../redux/slices/api/authApiSlice'
import {BsEye, BsEyeSlash} from 'react-icons/bs'

const Login = () => {
  const {user} = useSelector((state) => state.auth)
  const {
    register,
    handleSubmit,
    formState: {errors},
  } = useForm()

  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [login, {isLoading}] = useLoginMutation()
  const [showPassword, setShowPassword] = useState(false)

  const handleLogin = async (data) => {
    try {
      const res = await login(data).unwrap()
      dispatch(setCredentials(res))
      console.log(res)
      dispatch(setToken(res.access_token))
      dispatch(setRefreshToken(res.refresh_token))
      navigate('/')
    } catch (err) {
      toast.error(err?.data?.message || err.error)
    }
  }

  useEffect(() => {
    user && navigate('/dashboard')
  }, [user])

  return (
    <div className='w-full min-h-screen flex items-center justify-center flex-col lg:flex-row bg-[#f3f4f6] from-[#302943] via-slate-900 to-black'>
      <div className='w-full md:w-auto flex gap-0 md:gap-40 flex-col md:flex-row items-center justify-center'>
        <div className='h-full w-full lg:w-2/3 flex flex-col items-center justify-center'>
          <div className='w-full md:max-w-lg 2xl:max-w-3xl flex flex-col items-center justify-center gap-5 md:gap-y-10 2xl:-mt-20'>
            <span>Manage all your task in one place!</span>
            <p className='flex flex-col gap-0 md:gap-4 text-4xl md:text-6xl 2xl:text-7xl font-black text-center  text-blue-700'>
              <span>TM3-Application</span>
              <span>Task Manager</span>
            </p>

            <div className='cell'>
              <div className='circle rotate-in-up-left'></div>
            </div>
          </div>
        </div>

        <div className='w-full md:w-1/3 p-4 md:p-1 flex flex-col justify-center items-center'>
          <form
            onSubmit={handleSubmit(handleLogin)}
            className='form-container w-full md:w-[400px] flex flex-col gap-y-8 bg-white px-10 pt-14 pb-14'
          >
            <div>
              <p className='text-blue-600 text-3xl font-bold text-center'>
                Welcome back!
              </p>
              <p className='text-center text-base text-gray-70'>
                Keep all your credetials safe!
              </p>
            </div>
            <div className='flex flex-col gap-y-5'>
              <Textbox
                placeholder='you@example.com'
                type='email'
                name='email'
                label='Email Address'
                className='w-full rounded-full'
                register={register('email', {
                  required: 'Email Address is required!',
                })}
                error={errors.email ? errors.email.message : ''}
              />
              <div className='relative'>
                <Textbox
                  placeholder='password'
                  type={showPassword ? 'text' : 'password'}
                  name='password'
                  label='Password'
                  className='w-full rounded-full pr-10'
                  register={register('password', {
                    required: 'Password is required!',
                  })}
                  error={errors.password ? errors.password.message : ''}
                />
                <div
                  className='absolute right-4 top-[70%] transform -translate-y-1/2 cursor-pointer text-gray-500'
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? (
                    <BsEye size={20} />
                  ) : (
                    <BsEyeSlash size={20} />
                  )}
                </div>
              </div>
              <span className='text-sm text-gray-600 hover:underline cursor-pointer'>
                Forget Password?
              </span>
            </div>
            {isLoading ? (
              <Loading />
            ) : (
              <Button
                type='submit'
                label='Log in'
                className='w-full h-10 bg-blue-700 text-white rounded-full'
              />
            )}
            <p className='text-center text-sm text-gray-600 mt-2'>
              Don't have account yet?{' '}
              <span
                onClick={() => navigate('/register')}
                className='text-blue-600 hover:underline cursor-pointer'
              >
                Register
              </span>
            </p>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Login
