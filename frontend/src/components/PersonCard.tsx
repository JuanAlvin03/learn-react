function PersonCard({ person } : { person: { name: string, age: number } }) {
  return (
    <div className="person-card">
      <h2>{person.name}</h2>
      <p>Age: {person.age}</p>
    </div>
  )
}
export default PersonCard