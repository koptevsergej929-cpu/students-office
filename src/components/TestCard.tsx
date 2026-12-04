import styled from "@emotion/styled";
import { Link } from "react-router-dom";

interface TestCardProps {
  id: number;
  title: string;
  description: string;
  tags: string[];
  date: string;
  time: string;
  status: "new" | "completed" | "retake";
  score?: string;
}

const Card = styled.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 24px;
  border: 1px solid #e5e7eb;
  display: flex;
  flex-direction: column;
  position: relative;
  min-height: 220px;
  transition: box-shadow 0.2s;

  &:hover {
    box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.05);
  }
`;

const Title = styled(Link)`
  margin: 0 0 8px 0;
  font-size: 18px;
  font-weight: 600;
  color: #0f172a;
  text-decoration: none;
  display: block;

  &:hover {
    color: #0E73F6;
  }
`;

const Description = styled.p`
  margin: 0 0 16px 0;
  font-size: 13px;
  color: #64748b;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const TagsWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 20px;
`;

const Tag = styled.span`
  background: #f1f5f9;
  color: #475569;
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 12px;
`;

const MetaInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: auto;
`;

const DateBadge = styled.span`
  background: #f59e0b;
  color: white;
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: bold;
`;

const TimeBadge = styled.span`
  color: #64748b;
  font-size: 12px;
  display: flex;
  align-items: center;
  gap: 4px;
`;

const ActionButton = styled(Link)<{ variant: "primary" | "success" | "outline" }>`
  padding: 8px 20px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  margin-left: auto;
  border: none;
  text-decoration: none;
  display: inline-block;
  
  ${({ variant }) => {
    if (variant === "primary") return `background: #0E73F6; color: white; &:hover { background: #0b5bc4; }`;
    if (variant === "success") return `background: #10b981; color: white; &:hover { background: #059669; }`;
    if (variant === "outline") return `background: transparent; border: 1px solid #cbd5e1; color: #0f172a; &:hover { background: #f1f5f9; }`;
  }}
`;

const ScoreRibbon = styled.div`
  position: absolute;
  top: 0;
  right: 40px;
  background: #dbeafe;
  color: #2563eb;
  padding: 10px 10px 20px 10px;
  font-size: 16px;
  font-weight: bold;
  clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 85%, 0 100%);
`;

export function TestCard({ id, title, description, tags, date, time, status, score }: TestCardProps) {
  return (
    <Card>
      {score && <ScoreRibbon>{score}</ScoreRibbon>}
      
      {/* Ссылка на конкретный тест */}
      <Title to={`/student/tests/${id}`}>{title}</Title>
      
      <Description>{description}</Description>
      
      <TagsWrapper>
        {tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </TagsWrapper>

      <MetaInfo>
        <DateBadge>{date}</DateBadge>
        <TimeBadge>🕒 {time}</TimeBadge>
        
        {status === "new" && <ActionButton to={`/student/tests/${id}`} variant="primary">Пройти</ActionButton>}
        {status === "completed" && <ActionButton to={`/student/tests/${id}`} variant="success">Выполнено ✓</ActionButton>}
        {status === "retake" && <ActionButton to={`/student/tests/${id}`} variant="outline">Пройти заново ↻</ActionButton>}
      </MetaInfo>
    </Card>
  );
}