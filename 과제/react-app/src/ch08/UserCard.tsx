// 과제 1. props를 받는 UserCard

interface UserCardProps {
  name: string;
  role: string;
  avatarUrl?: string;
}

export default function UserCard({ name, role, avatarUrl }: UserCardProps) {
  return (
    <div className="card">
      {avatarUrl ? (
        <img src={avatarUrl} alt="" width={48} height={48} />
      ) : (
        <span>{name[0]}</span>
      )}
      <div>
        <strong>{name}</strong>
        <p className="muted">{role}</p>
      </div>
    </div>
  );
}
