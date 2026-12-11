const skills = ['HTML', 'CSS', 'React']

function ProfileCard() {
  return (
    <section className="card profile-card">
      <h2>Анна Иванова</h2>
      <h3>Веб-разработчик</h3>
      <p>Люблю писать чистый код и изучать новые технологии</p>
      <ul className="skills">
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </section>
  )
}

export default ProfileCard
