import { TitlePage } from "./title/TitlePage";

export function NotFoundPage() {
  return (
    <div style={{ padding: "40px" }}>
      <TitlePage>404 — Страница не найдена</TitlePage>
      <p>Запрошенный адрес не существует.</p>
    </div>
  );
}