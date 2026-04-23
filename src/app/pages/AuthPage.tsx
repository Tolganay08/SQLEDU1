import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { BookOpen, Moon, Sun } from 'lucide-react';
import { useTheme } from '../components/ThemeProvider';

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

  const validateEmail = (value: string) => {
    if (!value) {
      setEmailError('Email міндетті');
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
      setEmailError('Email пішімі қате');
      return false;
    }
    setEmailError('');
    return true;
  };

  const validatePassword = (value: string) => {
    if (!value) {
      setPasswordError('Құпиясөз міндетті');
      return false;
    }
    if (value.length < 6) {
      setPasswordError('Құпиясөз кемінде 6 символдан тұруы керек');
      return false;
    }
    if (!/[A-Z]/.test(value)) {
      setPasswordError('Құпиясөзде үлкен әріп болуы керек');
      return false;
    }
    if (!/[0-9]/.test(value)) {
      setPasswordError('Құпиясөзде сан болуы керек');
      return false;
    }
    setPasswordError('');
    return true;
  };

  const validateName = (value: string) => {
    if (!value) {
      setNameError('Аты-жөні міндетті');
      return false;
    }
    if (value.length < 3) {
      setNameError('Аты-жөні кемінде 3 символдан тұруы керек');
      return false;
    }
    setNameError('');
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const isEmailValid = validateEmail(email);
    const isPasswordValid = validatePassword(password);
    const isNameValid = !isLogin ? validateName(name) : true;

    if (isEmailValid && isPasswordValid && isNameValid) {
      const fallbackName = email.split('@')[0] || 'Пайдаланушы';
      const currentUserName = !isLogin ? name : fallbackName;
      localStorage.setItem(
        'currentUser',
        JSON.stringify({
          name: currentUserName,
          email,
          role: isAdmin ? 'admin' : 'student',
        }),
      );

      if (isAdmin) {
        navigate('/admin');
      } else {
        navigate('/student');
      }
    }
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
            onClick={() => setIsAdmin(false)}
            className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-all ${
              !isAdmin
                ? 'bg-white dark:bg-slate-800 text-red-600 dark:text-red-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Студент
          </button>
          <button
            onClick={() => setIsAdmin(true)}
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
              onClick={() => setIsLogin(true)}
              className={`pb-2 text-sm font-medium transition-all ${
                isLogin
                  ? 'text-red-600 dark:text-red-400 border-b-2 border-red-600 dark:border-red-400'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              Кіру
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`pb-2 text-sm font-medium transition-all ${
                !isLogin
                  ? 'text-red-600 dark:text-red-400 border-b-2 border-red-600 dark:border-red-400'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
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
                  onChange={(e) => {
                    setName(e.target.value);
                    if (nameError) validateName(e.target.value);
                  }}
                  onBlur={(e) => validateName(e.target.value)}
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
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (emailError) validateEmail(e.target.value);
                }}
                onBlur={(e) => validateEmail(e.target.value)}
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
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (passwordError) validatePassword(e.target.value);
                }}
                onBlur={(e) => validatePassword(e.target.value)}
                className={`mt-1 ${passwordError ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
              />
              {passwordError && <p className="text-red-500 text-xs mt-1">{passwordError}</p>}
              {!isLogin && !passwordError && password && (
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Үлкен әріп, сан және 6+ символ
                </p>
              )}
            </div>

            {isLogin && (
              <div className="flex justify-end">
                <button type="button" className="text-xs text-red-600 dark:text-red-400 hover:underline">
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

        <p className="text-center text-slate-500 dark:text-slate-400 text-xs mt-6">
          © 2026 SQL-EDU
        </p>
      </div>
    </div>
  );
}
