import styled from "@emotion/styled";

interface TitlePageProps {
  children: React.ReactNode;
}

const Title = styled.h1`
  margin: 0;
  color: #1672f7;
  font-size: 32px;
  font-weight: 700;
`;

export function TitlePage({ children }: TitlePageProps) {
  return <Title>{children}</Title>;
}