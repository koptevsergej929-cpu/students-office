import styled from "@emotion/styled";
import { Outlet, useNavigate } from "react-router-dom";

const LayoutWrapper = styled.div`
  display: flex;
  min-height: 100vh;
  background-color: #f4f6f8;

  @media (max-width: 600px) {
    flex-direction: column;
  }
`;

const Sidebar = styled.aside`
  width: 250px;
  background-color: #2c3e50;
  color: white;
  padding: 20px;

  @media (max-width: 600px) {
    width: 100%;
  }
`;

const MainContent = styled.main`
  flex: 1;
  padding: 40px;
`;

type AdminLayoutProps = {
  logout: () => void;
};

const LogoutButton = styled.button`
  margin-top: auto;
  padding: 12px;
  background: transparent;
  border: 1px solid #ef4444;
  color: #ef4444;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.2s;

  &:hover {
    background: #ef4444;
    color: white;
  }
`;

export function AdminLayout({ logout }: AdminLayoutProps) {
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login', { replace: true });
  }

  return (
    <LayoutWrapper>
      <Sidebar>
        <h2>Панель администратора</h2>
        <p style={{ marginTop: "10px", fontSize: "14px", opacity: 0.8 }}>
          Навигация появится позже.
        </p>
        <LogoutButton onClick={handleLogout}>
          Выйти
        </LogoutButton>
      </Sidebar>
      <MainContent>
        <Outlet />
      </MainContent>
    </LayoutWrapper>
  );
}