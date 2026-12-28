import { useEffect, useState } from 'react';
import { ArrowRight, Eye, EyeOff, Lock, Mail } from 'lucide-react';
import toast from 'react-hot-toast';
import { Link, useNavigate } from 'react-router-dom';
import { AuthLayout } from '../components/auth/AuthLayout.jsx';
import { Button } from '../components/ui/Button.jsx';
import { FormField, Input } from '../components/ui/FormField.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { getApiErrorMessage } from '../services/api.js';

export const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showColdStartHint, setShowColdStartHint] = useState(false);

  useEffect(() => {
    if (!isSubmitting) {
      setShowColdStartHint(false);
      return;
    }
    const timer = setTimeout(() => setShowColdStartHint(true), 3000);
    return () => clearTimeout(timer);
  }, [isSubmitting]);

  const validate = () => {
    const nextErrors = {};
    const email = formData.email.trim();

    if (!email) {
      nextErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      nextErrors.password = 'Password is required';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (serverError) {
      setServerError('');
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting || !validate()) return;

    setIsSubmitting(true);
    setServerError('');

    try {
      await login({
        email: formData.email.trim(),
        password: formData.password,
      });
      toast.success('Welcome back!');
      navigate('/', { replace: true });
    } catch (error) {
      setServerError(getApiErrorMessage(error, 'Invalid email or password.'));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout>
      <div className="tv-hero-reveal rounded-[22px] border border-[#E4E7EC] bg-white p-6 shadow-tv-elevated sm:p-8">
        <div className="mb-6">
          <h1 className="font-display text-[26px] font-bold tracking-[-0.025em] text-[#101828] sm:text-[30px]">
            Welcome back
          </h1>
          <p className="mt-1.5 text-[14px] text-[#475467]">
            Sign in to continue managing your tasks and deadlines.
          </p>
        </div>

        {serverError && (
          <div
            role="alert"
            className="mb-5 rounded-[11px] border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-[13px] font-medium text-[#DC2626]"
          >
            {serverError}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <FormField id="email" label="Email address" error={errors.email}>
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              leadingIcon={Mail}
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              hasError={Boolean(errors.email)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'email-error' : undefined}
            />
          </FormField>

          <FormField id="password" label="Password" error={errors.password}>
            <Input
              id="password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              leadingIcon={Lock}
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              hasError={Boolean(errors.password)}
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? 'password-error' : undefined}
              trailing={
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute inset-y-0 right-0 flex w-10 items-center justify-center rounded-r-[11px] text-[#667085] transition-colors hover:text-[#101828]"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              }
            />
          </FormField>

          <Button
            type="submit"
            size="lg"
            isLoading={isSubmitting}
            loadingText="Signing in..."
            className="group mt-2 w-full"
          >
            <span>Sign in</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Button>

          {showColdStartHint && (
            <p className="text-center text-xs text-[#667085]" role="status">
              Waking up server — first connection may take a moment.
            </p>
          )}
        </form>

        <div className="mt-6 border-t border-[#F2F4F7] pt-5 text-center text-[14px] text-[#475467]">
          Don&apos;t have an account?{' '}
          <Link
            to="/register"
            className="font-semibold text-[#4F46E5] transition-colors hover:text-[#4338CA]"
          >
            Create an account
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
};
