import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router';
import { BookOpen, Moon, Sun } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { useTheme } from '../components/ThemeProvider';
import {
  ADMIN_CREDENTIALS,
  authenticateAdmin,
  authenticateStudent,
  registerStudent,
  setCurrentUser,
} from '../lib/auth';

export default function AuthPage() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const [isLogin, setIsLogin] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [nameError, setNameError] = useState('');

  const clearErrors = () => {
    setEmailError('');
    setPasswordError('');
    setNameError('');
  };

  const handleRoleChange = (nextIsAdmin: boolean) => {
    setIsAdmin(nextIsAdmin);
    clearErrors();

    if (nextIsAdmin) {
      setIsLogin(true);
      setName('');
    }
  };

  const handleModeChange = (nextIsLogin: boolean) => {
    if (isAdmin && !nextIsLogin) {
      return;
    }

    setIsLogin(nextIsLogin);
    clearErrors();
  };

  const validateEmail = (value: string) => {
    const trimmedValue = value.trim();

    if (!trimmedValue) {
      setEmailError('Email міндетті');
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedValue)) {
      setEmailError('Email пішімі қате');
      return false;
    }

    setEmailError('');
    return true;
  };

  const validateLoginPassword = (value: string) => {
    if (!value) {
      setPasswordError('Құпиясөз міндетті');
      return false;
    }

    setPasswordError('');
    return true;
  };

  const validateRegistrationPassword = (value: string) => {
    if (!value) {
      setPasswordError('Құпиясөз міндетті');
      return false;
    }

    if (value.length < 6) {
      setPasswordError('Құпиясөз кемінде 6 символдан тұруы керек');
      return false;
    }

    if (!/[A-Z]/.test(value)) {
      setPasswordError('Құпиясөзде кемінде бір бас әріп болуы керек');
      return false;
    }

    if (!/[0-9]/.test(value)) {
      setPasswordError('Құпиясөзде кемінде бір сан болуы керек');
      return false;
    }

    setPasswordError('');
    return true;
  };

  const validateName = (value: string) => {
    const trimmedValue = value.trim();

    if (!trimmedValue) {
      setNameError('Аты-жөні міндетті');
      return false;
    }

    if (trimmedValue.length < 3) {
      setNameError('Аты-жөні кемінде 3 символдан тұруы керек');
      return false;
    }

    setNameError('');
    return true;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const isEmailValid = validateEmail(trimmedEmail);
    const isPasswordValid = isLogin
      ? validateLoginPassword(password)
      : validateRegistrationPassword(password);
    const isNameValid = isLogin ? true : validateName(trimmedName);

    if (!isEmailValid || !isPasswordValid || !isNameValid) {
      return;
    }

    if (!isLogin && authenticateAdmin(trimmedEmail, password)) {
      setEmailError('Бұл email әкімші аккаунтына тиесілі');
      return;
    }

    if (isLogin && authenticateAdmin(trimmedEmail, password)) {
      setCurrentUser({
        name: ADMIN_CREDENTIALS.name,
        email: ADMIN_CREDENTIALS.email,
        role: 'admin',
      });
      navigate('/admin');
      return;
    }

    if (isAdmin) {
      if (!authenticateAdmin(trimmedEmail, password)) {
        setEmailError('Әкімші email немесе құпиясөз қате');
        setPasswordError('Әкімші email немесе құпиясөз қате');
        return;
      }

      setCurrentUser({
        name: ADMIN_CREDENTIALS.name,
        email: ADMIN_CREDENTIALS.email,
        role: 'admin',
      });
      navigate('/admin');
      return;
    }

    if (isLogin) {
      const result = authenticateStudent(trimmedEmail, password);

      if (!result.ok) {
        if (result.reason === 'not_found') {
          setEmailError('Бұл email бойынша аккаунт табылмады');
        } else if (result.reason === 'password_missing') {
          setPasswordError('Бұл аккаунт ескі нұсқада сақталған. Қайта тіркеліп алыңыз');
        } else {
          setPasswordError('Құпиясөз қате');
        }
        return;
      }

      setCurrentUser({
        name: result.student.name,
        email: result.student.email,
        role: 'student',
      });
      navigate('/student');
      return;
    }

    const registrationResult = registerStudent({
      name: trimmedName,
      email: trimmedEmail,
      password,
    });

    if (!registrationResult.ok) {
      setEmailError('Бұл email-пен аккаунт бұрыннан тіркелген');
      return;
    }

    setCurrentUser({
      name: registrationResult.student.name,
      email: registrationResult.student.email,
      role: 'student',
    });
    navigate('/student');
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 flex items-center justify-center p-4 transition-colors">
      <Button
        variant="ghost"
        size="icon"
        onClick={toggleTheme}
        className="fixed top-4 right-4 text-slate-600 dark:text-slate-400"
      >
        {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
      </Button>

      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-3">
            <div className="w-12 h-12 bg-red-600 dark:bg-red-500 rounded-lg flex items-center justify-center">
              <BookOpen className="w-7 h-7 text-white" />
            </div>
          </div>
          <h1 className="text-2xl font-medium text-slate-900 dark:text-white mb-1">SQL-EDU</h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">SQL үйрену платформасы</p>
        </div>

        <div className="flex gap-2 mb-6 p-1 bg-slate-100 dark:bg-slate-900 rounded-lg">
          <button
            type="button"
            onClick={() => handleRoleChange(false)}
            className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-all ${
              !isAdmin
                ? 'bg-white dark:bg-slate-800 text-red-600 dark:text-red-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Студент
          </button>
          <button
            type="button"
            onClick={() => handleRoleChange(true)}
            className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-all ${
              isAdmin
                ? 'bg-white dark:bg-slate-800 text-red-600 dark:text-red-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Әкімші
          </button>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-6 shadow-sm">
          <div className="flex gap-6 mb-6 border-b border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={() => handleModeChange(true)}
              className={`pb-2 text-sm font-medium transition-all ${
                isLogin
                  ? 'text-red-600 dark:text-red-400 border-b-2 border-red-600 dark:border-red-400'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              Кіру
            </button>
            <button
              type="button"
              onClick={() => handleModeChange(false)}
              className={`pb-2 text-sm font-medium transition-all ${
                !isLogin
                  ? 'text-red-600 dark:text-red-400 border-b-2 border-red-600 dark:border-red-400'
                  : 'text-slate-500 dark:text-slate-400'
              } ${isAdmin ? 'cursor-not-allowed opacity-50' : ''}`}
              disabled={isAdmin}
            >
              Тіркелу
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div>
                <Label htmlFor="name" className="text-sm text-slate-700 dark:text-slate-300">
                  Толық аты-жөні
                </Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Аты-жөніңізді енгізіңіз"
                  value={name}
                  onChange={(event) => {
                    const nextValue = event.target.value;
                    setName(nextValue);
                    if (nameError) {
                      validateName(nextValue);
                    }
                  }}
                  onBlur={(event) => validateName(event.target.value)}
                  className={`mt-1 ${nameError ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
                />
                {nameError && <p className="text-red-500 text-xs mt-1">{nameError}</p>}
              </div>
            )}

            <div>
              <Label htmlFor="email" className="text-sm text-slate-700 dark:text-slate-300">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="example@email.com"
                value={email}
                onChange={(event) => {
                  const nextValue = event.target.value;
                  setEmail(nextValue);
                  if (emailError) {
                    validateEmail(nextValue);
                  }
                }}
                onBlur={(event) => validateEmail(event.target.value)}
                className={`mt-1 ${emailError ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
              />
              {emailError && <p className="text-red-500 text-xs mt-1">{emailError}</p>}
            </div>

            <div>
              <Label htmlFor="password" className="text-sm text-slate-700 dark:text-slate-300">
                Құпиясөз
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(event) => {
                  const nextValue = event.target.value;
                  setPassword(nextValue);
                  if (passwordError) {
                    if (isLogin) {
                      validateLoginPassword(nextValue);
                    } else {
                      validateRegistrationPassword(nextValue);
                    }
                  }
                }}
                onBlur={(event) => {
                  if (isLogin) {
                    validateLoginPassword(event.target.value);
                    return;
                  }

                  validateRegistrationPassword(event.target.value);
                }}
                className={`mt-1 ${passwordError ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
              />
              {passwordError && <p className="text-red-500 text-xs mt-1">{passwordError}</p>}
              {!isLogin && !passwordError && password && (
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Кемінде 6 символ, 1 бас әріп және 1 сан қолданыңыз
                </p>
              )}
            </div>

            {isLogin && (
              <div className="flex justify-end">
                <button
                  type="button"
                  className="text-xs text-red-600 dark:text-red-400 hover:underline"
                  onClick={() => window.alert('Құпиясөзді қалпына келтіру әлі қосылмаған')}
                >
                  Құпиясөзді ұмыттыңыз ба?
                </button>
              </div>
            )}

            <Button
              type="submit"
              className="w-full bg-red-600 hover:bg-red-700 dark:bg-red-500 dark:hover:bg-red-600 text-white py-5 rounded-lg text-sm"
            >
              {isLogin ? 'Кіру' : 'Тіркелу'}
            </Button>
          </form>
        </div>

        <p className="text-center text-slate-500 dark:text-slate-400 text-xs mt-6">© 2026 SQL-EDU</p>
      </div>
    </div>
  );
}
