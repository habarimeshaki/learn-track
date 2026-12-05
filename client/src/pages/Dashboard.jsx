function Dashboard({ skills }) {
  const totalHours = skills.reduce((sum, skill) => sum + skill.hourStudied, 0);
  const mastered = skills.filter((skill) => skill.hourStudied >= 50).length;

  return (
    <section>
      <h1>Dashboard</h1>
      <div className="stats">
        <div className="stat">
          <h2>{skills.length}</h2>
          <p>Skills</p>
        </div>
        <div className="stat">
          <h2>{totalHours}</h2>
          <p>Total hours</p>
        </div>
        <div className="stat">
          <h2>{mastered}</h2>
          <p>Mastered</p>
        </div>
      </div>
    </section>
  );
}

export default Dashboard;