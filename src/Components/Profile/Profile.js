import React, { useEffect, useState } from "react";
import axios from "axios";
import './Profile.css'

const Profile = ({ closePopup, onLogout }) => {

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const token = localStorage.getItem("token");

    axios.get("http://localhost:5000/profile", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
    .then((res) => {
      setUser(res.data.user);
      setLoading(false);
    })
    .catch((error) => {
      console.log("Profile Error:", error);
      setLoading(false);
    });

  }, []);

  

 if (loading) {
  return (
    <div className="fixed inset-0 flex justify-center items-center z-50">
      <div className="bg-white text-black px-8 py-4 rounded-lg shadow-lg">
        Loading Profile...
      </div>
    </div>
  );
}

if (!user) {
  return (
    <div className="fixed inset-0 flex justify-center items-center z-50">
      <div className="bg-white text-black px-8 py-6 rounded-lg shadow-lg text-center">
        <p className="mb-5">
          Please login to view your profile.
        </p>

        <button onClick={closePopup}
          className="bg-red-600 text-white px-6 py-2 rounded-md">
          OK
        </button>
      </div>
    </div>
  );
}

  const handleLogout = () => {
  localStorage.removeItem("token");
  alert("Logged out successfully!");
  onLogout();
  closePopup();
};
  
return (
  <div className="min-h-screen flex justify-center items-center p-5 profile-block">

    <div className="w-full max-w-md bg-[#222] text-white rounded-xl p-8 shadow-lg">

      <div className="flex justify-between items-center mb-6">
  <h1 className="text-2xl font-bold">
    My Profile
  </h1>

  <button
    onClick={closePopup}
    className="text-gray-400 hover:text-white text-2xl"
  >
    ✖
  </button>
</div>

      {/* Profile Avatar */}
      <div className="flex items-center gap-4 mb-6">
        <div className="w-20 h-20 rounded-full bg-gray-600 flex items-center justify-center text-3xl">
          👤
        </div>

        <div>
          <h2 className="text-xl font-semibold">
            {user.name}
          </h2>
          <p className="text-gray-400 text-sm">
            {user.email}
          </p>
        </div>
      </div>

      <hr className="border-gray-600 mb-5" />

      <h3 className="text-gray-400 text-sm mb-4">
        ACCOUNT DETAILS
      </h3>

      <div className="space-y-4">
        <div className="flex justify-between">
          <span className="text-gray-400">Full Name</span>
          <span>{user.name}</span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-400">Email</span>
          <span>{user.email}</span>
        </div>
      </div>

      <hr className="border-gray-600 my-6" />

            <button
                onClick={handleLogout}
                className="w-full bg-red-600 hover:bg-red-700 py-3 rounded-md font-semibold"
            >
                Logout
            </button>

    </div>
  </div>
);

};

export default Profile;