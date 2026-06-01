//.components include your bio.jts

function Bio()
{
    const bioText= "Passionate MERN Stack Developer with 2-yrs of Experience, I Am Passionate on Working with the Frontend As Well as backend Developer";
    const skills=["Git","React","React-native","Javascript","Node.js","Css","Git","Github","Python","Java","C","Data-Analytics"];
    return(

        <div className="bio-section">
            <h3>About me</h3>
            <p className="bio-text">{bioText}</p>
            <h3>Skills</h3>
            <div className="skills-container">
                {skills.map((skills,index)=>(
                    <span key={index} className="skill-tag">{skills}</span>
                ))}
            </div>
        </div>

    )
}

export default Bio;
