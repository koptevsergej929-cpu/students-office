import { TitlePage } from "../title/TitlePage";

export function AdminHome() {
  return (
    <div>
      <TitlePage>Главная страница администратора</TitlePage>
      <p>Добро пожаловать в панель управления. Выберите раздел.</p>
    </div>
  );
}

export function AdminTests() {
  return (
    <div>
      <TitlePage>Управление тестированиями</TitlePage>
      <p>Здесь администратор может создавать и редактировать тесты.</p>
    </div>
  );
}

export function AdminUsers() {
  return (
    <div>
      <TitlePage>Управление пользователями</TitlePage>
      <p>Здесь администратор может управлять списком студентов.</p>
    </div>
  );
}