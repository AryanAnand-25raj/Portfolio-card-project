// Components - Avatar.js
import aryanImg from './aryan.jpg'

function Avatar() {
return (
    <div className="Avatar-container">
    <img src={aryanImg} alt="Profile" className="avatar-image" />
    <div className="avatar-border"></div>
    </div>
);
}

export default Avatar;