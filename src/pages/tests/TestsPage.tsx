import { Link } from "react-router-dom";
import { TitlePage } from "../title/TitlePage";

export function TestsPage() {
  return (
    <>
      <TitlePage>Тестирования</TitlePage>
      <ul style={{ marginTop: "20px", display: "flex", flexDirection: "column", gap: "10px" }}>
        <li>
          <Link to="/student/tests/1">Тестирование №1</Link>
        </li>
        <li>
          <Link to="/student/tests/2">Тестирование №2</Link>
        </li>
        <li>
          <Link to="/student/tests/3">Тестирование №3</Link>
        </li>
      </ul>
    </>
  );
}