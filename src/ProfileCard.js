function ProfileCard(props) {
  return (
    <div className="profile-card">
      <img
        src={props.image}
        alt={props.name}
        className="profile-image"
      />

      <h2>{props.name}</h2>

      <p>{props.role}</p>

      <button>View Profile</button>
    </div>
  );
}

export default ProfileCard;