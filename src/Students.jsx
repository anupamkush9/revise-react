function Student({std}){
    return (
        <div className="student-card">
            <h5><span>👤 Name:</span> {std.name}</h5>
            <h5><span>🎂 Age:</span> {std.age}</h5>
            <h5><span>📧 Email:</span> {std.email}</h5>
        </div>
    )
}

export default Student;
