import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import styled from "@emotion/styled";
import type { Role } from '../../types';
import { Icon } from '../../icons/icons';

const PageWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f8f9fa;
  font-family: Arial, sans-serif;
`;

const LoginCard = styled.div`
  width: 100%;
  max-width: 400px;
  background-color: #ffffff;
  padding: 40px;
  border-radius: 8px;
  box-shadow: 0px 4px 20px rgba(0, 0, 0, 0.05);
  border: 1px solid #e5e7eb;
`;

const Title = styled.h1`
  margin: 0 0 30px 0;
  font-size: 24px;
  font-weight: 700;
  color: #111318;
  text-align: center;
`;

const FormGroup = styled.div`
  margin-bottom: 16px;
`;

const Label = styled.label`
  display: block;
  font-size: 13px;
  color: #64748b;
  margin-bottom: 6px;
`;

const Input = styled.input`
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  font-size: 14px;
  color: #111318;
  outline: none;
  transition: border-color 0.2s;
  &:focus { border-color: #0E73F6; }
`;

const CheckboxGroup = styled.label`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 20px;
  margin-bottom: 24px;
  font-size: 13px;
  color: #111318;
  cursor: pointer;
`;

const Checkbox = styled.input`
  width: 16px;
  height: 16px;
  cursor: pointer;
  accent-color: #0E73F6;
`;

const SubmitButton = styled.button`
  width: 100%;
  padding: 12px;
  background-color: #4FA0FF;
  color: #ffffff;
  border: none;
  border-radius: 6px;
  font-size: 15px;
  font-weight: 500;
  transition: background-color 0.2s;
  &:hover { background-color: #0E73F6; }
`;

const ErrorText = styled.p`
  color: #ef4444;
  font-size: 13px;
  margin-bottom: 16px;
  text-align: center;
`;
//стили для глаза
const PasswordWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`;

const input = styled.input`
  width: 100%;
  padding: 10px 12px;
  padding-right: 40px; /* Отступ справа для глазика */
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  font-size: 14px;
  color: #111318;
  outline: none;
  transition: border-color 0.2s;
  &:focus { border-color: #0E73F6; }
`;
//кнопка глаз
const TogglePasswordButton = styled.button`
  position: absolute;
  right: 10px;
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  display: flex;
  align-items: center;
  color: #64748b;
  &:hover { color: #111318; }
`;

type LoginPageProps = {
  role: Role | null;
  login: (role: Role, remember: boolean) => void;
};

export function LoginPage({ role, login }: LoginPageProps) {
  const navigate = useNavigate();

  // Шаг 3: Состояния
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState('');

  const [showPassword, setShowPassword] = useState(false);

  if (role) {
    return (
      <Navigate
        to={role === 'admin' ? '/admin' : '/student/tests'}
        replace
      />
    );
  }

  //Обработчик отправки
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
   
    let nextRole: Role;
   
    if (username === 'student') {
      nextRole = 'student';
    } else if (username === 'admin') {
      nextRole = 'admin';
    } else {
      setError('Неверный логин (используйте "student" или "admin")');
      return;
    }
   
    setError('');
    login(nextRole, remember);

    if (nextRole === 'admin') {
      navigate('/admin');
    } else {
      navigate('/student/tests');
    }

    navigate(
      nextRole === 'admin' ? '/admin' : '/student/tests',
      { replace: true }
    );
  }

  return (
    <PageWrapper>
      <LoginCard>
        <Title>Добро пожаловать!</Title>
        
        <form onSubmit={handleSubmit}>
          <FormGroup>
            <Label htmlFor="username">Логин</Label>
            <Input
              id="username"
              autoComplete="username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              required
            />
          </FormGroup>

          <FormGroup>
            <Label htmlFor="password">Пароль</Label>
            <PasswordWrapper>
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
              <TogglePasswordButton
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Скрыть пароль" : "Показать пароль"}
              >
                <Icon name={showPassword ? "eyeOff" : "eye"} size={20} />
              </TogglePasswordButton>
            </PasswordWrapper>
          </FormGroup>

          <CheckboxGroup>
            <Checkbox 
              type="checkbox" 
              checked={remember}
              onChange={(event) => setRemember(event.target.checked)}
            />
            Запомнить меня
          </CheckboxGroup>

          {error && <ErrorText role="alert">{error}</ErrorText>}

          <SubmitButton type="submit">Войти</SubmitButton>
        </form>
      </LoginCard>
    </PageWrapper>
  );
}