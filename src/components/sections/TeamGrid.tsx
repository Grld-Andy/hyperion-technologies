import { team } from '../../constants/team';

export function TeamGrid() {
  return (
    <ul className="team">
      {team.map((member) => (
        <li key={member.name}>
          <img src={member.imgSrc} alt={member.name} loading="lazy" width={480} height={580} />
          <h3 className="h4">{member.name}</h3>
          <p>{member.title}</p>
        </li>
      ))}
    </ul>
  );
}
