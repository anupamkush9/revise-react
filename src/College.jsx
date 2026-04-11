import Student from "./Students";

function College({clg}){
    return (
        <div className="college-card">
            <div className="college-header">
                <h2>{clg.name}</h2>
            </div>
            <div className="college-info">
                <h3><span>📍 City:</span> {clg.city}</h3>
                <h3><span>🌐 Website:</span> <a href={`https://${clg.website}`} target="_blank" rel="noopener noreferrer">{clg.website}</a></h3>
            </div>
            <div className="students-section">
                <h2 className="students-title">👨‍🎓 Students</h2>
                <div className="students-grid">
                    {
                        clg.student.map((student, index)=>(
                            <div key={index}>
                                <Student std={student}></Student>
                            </div>
                        ))
                    }
                </div>
            </div>
        </div>
    )
}

export default College;
