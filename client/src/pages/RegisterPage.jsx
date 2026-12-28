import { useEffect, useState } from 'react';
import { ArrowRight, Check, Eye, EyeOff, Lock, Mail, User } from 'lucide-react';
import toast from 'react-hot-toast';
import { Link, useNavigate } from 'react-router-dom';
import { AuthLayout } from '../components/auth/AuthLayout.jsx';
import { Button } from '../components/ui/Button.jsx';
import { FormField, Input } from '../components/ui/FormField.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { getApiErrorMessage } from '../services/api.js';

export const RegisterPage = () => {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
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

  const passwordRules = [
    { label: '8+ chars', met: formData.password.length >= 8 },
    { label: '1 letter', met: /[A-Za-z]/.test(formData.password) },
    { label: '1 number', met: /\d/.test(formData.password) },
  ];

  const validate = () => {
    const nextErrors = {};
    const name = formData.name.trim();
    const email = formData.email.trim();

    if (!name) {
      nextErrors.name = 'Full name is required';
    } else if (name.length < 2) {
      nextErrors.name = 'Name must be at least 2 characters';
    }

    if (!email) {
      nextErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      nextErrors.password = 'Password is required';
    } else if (
      formData.password.length < 8 ||
      !/[A-Za-z]/.test(formData.password) ||
      !/\d/.test(formData.password)
    ) {
      nextErrors.password = 'Password does not meet all requirements';
    }

    if (formData.confirmPassword !== formData.password) {
      nextErrors.confirmPassword = 'Passwords do not match';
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
      await register({
        name: formData.name.trim(),
        email: formData.email.trim(),
        password: formData.password,
      });
      toast.success('Account created successfully!');
      navigate('/', { replace: true });
    } catch (error) {
      setServerError(getApiErrorMessage(error, 'Unable to create account.'));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout>
      <div className="tv-hero-reveal rounded-[22px] border border-[#E4E7EC] bg-white p-6 shadow-tv-elevated sm:p-7">
        <div className="mb-5">
          <h1 className="font-display text-[25px] font-bold tracking-[-0.025em] text-[#101828] sm:text-[28px]">
            Create your workspace
          </h1>
          <p className="mt-1 text-[14px] text-[#475467]">
            Start organizing tasks, priorities, and deadlines in minutes.
          </p>
        </div>

        {serverError && (
          <div
            role="alert"
            className="mb-4 rounded-[11px] border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-[13px] font-medium text-[#DC2626]"
          >
            {serverError}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
          <FormField id="name" label="Full name" error={errors.name}>
            <Input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              leadingIcon={User}
              value={formData.name}
              onChange={handleChange}
              placeholder="Alex Morgan"
              hasError={Boolean(errors.name)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'name-error' : undefined}
            />
          </FormField>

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

          <div>
            <FormField id="password" label="Password" error={errors.password}>
              <Input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                leadingIcon={Lock}
                value={formData.password}
                onChange={handleChange}
                placeholder="Create a strong password"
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

            <ul className="mt-2 flex flex-wrap gap-1.5" aria-label="Password requirements">
              {passwordRules.map((rule) => (
                <li
                  key={rule.label}
                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition-colors ${
                    rule.met
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                      : 'border-[#E4E7EC] bg-[#F7F8FC] text-[#667085]'
                  }`}
                >
                  <Check
                    className={`h-3 w-3 ${rule.met ? 'opacity-100' : 'opacity-45'}`}
                    aria-hidden="true"
                  />
                  {rule.label}
                </li>
              ))}
            </ul>
          </div>

          <FormField id="confirmPassword" label="Confirm password" error={errors.confirmPassword}>
            <Input
              id="confirmPassword"
              name="confirmPassword"
              type={showConfirmPassword ? 'text' : 'password'}
              autoComplete="new-password"
              leadingIcon={Lock}
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Re-enter your password"
              hasError={Boolean(errors.confirmPassword)}
              aria-invalid={Boolean(errors.confirmPassword)}
              aria-describedby={errors.confirmPassword ? 'confirmPassword-error' : undefined}
              trailing={
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  aria-label={
                    showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'
                  }
                  className="absolute inset-y-0 right-0 flex w-10 items-center justify-center rounded-r-[11px] text-[#667085] transition-colors hover:text-[#101828]"
                >
                  {showConfirmPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              }
            />
          </FormField>

          <Button
            type="submit"
            size="lg"
            isLoading={isSubmitting}
            loadingText="Creating workspace..."
            className="group mt-1 w-full"
          >
            <span>Create account</span>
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

        <div className="mt-5 border-t border-[#F2F4F7] pt-4 text-center text-[14px] text-[#475467]">
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-semibold text-[#4F46E5] transition-colors hover:text-[#4338CA]"
          >
            Sign in
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
};
