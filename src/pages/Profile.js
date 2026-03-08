import { useLocation } from "react-router-dom";

function Profile() {

  const location = useLocation();

  const user = location.state;

  return (
    <div className="screen">

      <h2>Account Settings</h2>

      {user && (

      <>
      <div className="profile">

        <img
        src="https://i.pravatar.cc/100"
        alt="profile"
        />

        <div>
          <h4>{user.name}</h4>
          <p>{user.email}</p>
        </div>

      </div>

      <p className="desc">
      Lorem ipsum dolor sit amet, consectetur adipiscing elit,
      sed diam nonumy eirmod tempor.
      </p>
      </>

      )}

    </div>
  );
}

export default Profile;