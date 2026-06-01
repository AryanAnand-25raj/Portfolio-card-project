// Components the Personal-Info.js

function PersonalInfo(){

    const name="Aryan Anand";
    const role="frontend-developer-react";
    const location="Delhi, India";
    const email="Anandaryan406@gamil.com";
    return(
        <div className="Personal_info">
            <h2 className="name">{name}</h2>
            <p className="role">{role}</p>
            <p className="location">{location}</p>
            <p className="email">{email}</p>
        </div>
    );
}

export default PersonalInfo;