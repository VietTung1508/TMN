import {useForm} from 'react-hook-form'
import {toast} from 'sonner'
import {useNavigate} from 'react-router-dom'
import Textbox from '../../components/Textbox'
import Button from '../../components/Button'
import Loading from '../../components/Loader'
import {useDispatch} from 'react-redux'
import {useRegisterMutation} from '../../redux/slices/api/authApiSlice'
import {useState} from 'react'
import {BsEye, BsEyeSlash} from 'react-icons/bs'
import {
  setCredentials,
  setRefreshToken,
  setToken,
} from '../../redux/slices/authSlice'

const Register = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: {errors},
  } = useForm()

  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [registerUser, {isLoading}] = useRegisterMutation()

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const handleRegister = async (data) => {
    if (data.password !== data.confirmPassword) {
      toast.error("Passwords don't match!")
      return
    }

    try {
      console.log(data)
      const res = await registerUser(data).unwrap()
      dispatch(setCredentials(res))
      dispatch(setToken(res.access_token))
      dispatch(setRefreshToken(res.refresh_token))
      navigate('/dashboard')
    } catch (err) {
      toast.error(err?.data?.message || err.error)
    }
  }

  return (
    <div className='w-full min-h-screen flex items-center justify-center bg-[#f3f4f6]'>
      <form
        onSubmit={handleSubmit(handleRegister)}
        className='w-[90%] md:w-[70%] lg:w-[60%] xl:w-[50%] flex flex-col gap-y-8 bg-white px-10 py-14 rounded-2xl shadow-lg'
      >
        <div>
          <p className='text-blue-600 text-3xl font-bold text-center'>
            Create Account
          </p>
          <p className='text-center text-base text-gray-700'>
            Fill in your details below
          </p>
        </div>

        <div className='flex flex-col gap-y-5'>
          <Textbox
            placeholder='your name'
            type='text'
            name='name'
            label='Full Name'
            className='w-full rounded-full'
            register={register('full_name', {
              required: 'Full name is required!',
            })}
            error={errors.name ? errors.name.message : ''}
          />

          <Textbox
            placeholder='you@example.com'
            type='email'
            name='email'
            label='Email Address'
            className='w-full rounded-full'
            register={register('email', {
              required: 'Email address is required!',
            })}
            error={errors.email ? errors.email.message : ''}
          />

          {/* Password field with eye toggle */}
          <div className='relative'>
            <Textbox
              placeholder='password'
              type={showPassword ? 'text' : 'password'}
              name='password'
              label='Password'
              className='w-full rounded-full pr-10'
              register={register('password', {
                required: 'Password is required!',
                minLength: {
                  value: 6,
                  message: 'Password must be at least 6 characters',
                },
              })}
              error={errors.password ? errors.password.message : ''}
            />
            <div
              className='absolute right-4 top-[70%] transform -translate-y-1/2 cursor-pointer text-gray-500'
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {showPassword ? <BsEye size={20} /> : <BsEyeSlash size={20} />}
            </div>
          </div>

          {/* Confirm password with eye toggle */}
          <div className='relative'>
            <Textbox
              placeholder='confirm password'
              type={showConfirmPassword ? 'text' : 'password'}
              name='confirmPassword'
              label='Confirm Password'
              className='w-full rounded-full pr-10'
              register={register('confirmPassword', {
                required: 'Please confirm your password!',
                validate: (value) =>
                  value === watch('password') || 'Passwords do not match!',
              })}
              error={
                errors.confirmPassword ? errors.confirmPassword.message : ''
              }
            />
            <div
              className='absolute right-4 top-[70%] transform -translate-y-1/2 cursor-pointer text-gray-500'
              onClick={() => setShowConfirmPassword((prev) => !prev)}
            >
              {showConfirmPassword ? (
                <BsEye size={20} />
              ) : (
                <BsEyeSlash size={20} />
              )}
            </div>
          </div>
        </div>

        {isLoading ? (
          <Loading />
        ) : (
          <Button
            type='submit'
            label='Register'
            className='w-full h-10 bg-blue-700 text-white rounded-full'
          />
        )}

        <p className='text-center text-sm text-gray-600 mt-2'>
          Already have an account?{' '}
          <span
            onClick={() => navigate('/login')}
            className='text-blue-600 hover:underline cursor-pointer'
          >
            Log in
          </span>
        </p>
      </form>
    </div>
  )
}

export default Register
