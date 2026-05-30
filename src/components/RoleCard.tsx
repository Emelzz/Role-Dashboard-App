interface Props {
  title: string;
  description: string;
  accent: string;
}

const RoleCard = ({ title, description, accent }: Props) => {
  return (
    <div
      className="role-card"
      style={{
        borderLeft: `8px solid ${accent}`,
      }}
    >
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
};

export default RoleCard;
