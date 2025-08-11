import React, { useState,useEffect } from "react";
import { Camera, User, Mail, Trash2 } from "lucide-react";
import { useAuthStore } from "../../store/authStore";
import { Loader } from "lucide-react";

export default function ProfilePage() {
  const [profileImage, setProfileImage] = useState(null);
  const defaultImage = "https://www.w3schools.com/howto/img_avatar.png";

  const { authUser, isUpdatingProfile,isRemovingProfile, updateProfile,removeProfile,checkAuth} = useAuthStore();

  const handleImageUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.readAsDataURL(file);

    reader.onloadend = async () => {
      const base64Image = reader.result;
      setProfileImage(base64Image);
      await updateProfile({ 
        userId: authUser?._id, 
        profilePic: base64Image 
      });
    };
  };

  const handleRemoveProfilePic = async () => {
    setProfileImage(null); 
    await removeProfile({ 
      userId: authUser?._id, 
    });
    await checkAuth();
  };


//to automaticaly reload the ncessary component when profile pic aupated its stored in auth user and after check auth is called the use effects reloads the necessary components
  useEffect(() => {
    setProfileImage(authUser?.profilePic || defaultImage);
  }, [authUser]);


  return (
    <div className="w-full max-w-xs sm:max-w-md mx-auto p-4 bg-gray-900 text-white rounded-lg shadow-lg mt-6">
      {/* Profile Heading */}
      <h2 className="text-xl font-semibold text-center mb-4">Profile</h2>

      {/* Profile Picture */}
      <div className="relative w-24 h-24 mx-auto">
        <img
          src={profileImage || authUser.profilePic || defaultImage}
          alt="Profile"
          className="w-full h-full object-cover rounded-full border-2 border-gray-700"
        />
        <label
          htmlFor="profile-upload"
          className={`absolute bottom-1 right-1 bg-gray-700 p-1 rounded-full cursor-pointer hover:bg-gray-600 transition ${
            isUpdatingProfile ? "animate-pulse pointer-events-none" : ""
          }`}
        >
          <Camera className="w-4 h-4" />
        </label>
        <input
          id="profile-upload"
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleImageUpload}
          disabled={isUpdatingProfile}
        />
      </div>

      <p className="text-xs text-gray-400 text-center mt-2">
        {isUpdatingProfile ? "Uploading..." : "Tap the camera to update"}
      </p>

      {/* Remove Profile Button */}
      {authUser.profilePic && (
        <button
          onClick={handleRemoveProfilePic}
          className="mt-3 flex items-center justify-center gap-2 bg-red-600 hover:bg-red-500 text-white px-3 py-1 rounded-md text-sm m-auto"
          disabled={isRemovingProfile}
        >
          <Trash2 className="w-4 h-4" />
          Remove Profile Picture
        </button>
      )}

      {/* Profile Info */}
      <div className="mt-4 space-y-3">
        <div className="bg-gray-800 p-2 rounded-md text-sm">
          <p className="flex items-center gap-2 font-medium">
            <User className="w-4 h-4" />
            {authUser?.name}
          </p>
        </div>

        <div className="bg-gray-800 p-2 rounded-md text-sm">
          <p className="flex items-center gap-2 font-medium">
            <Mail className="w-4 h-4" />
            {authUser?.email}
          </p>
        </div>

        <div className="flex justify-between bg-gray-800 p-2 rounded-md text-xs">
          <span>Created</span>
          <span>{authUser?.createdAt?.split("T")[0]}</span>
        </div>

        <div className="flex justify-between bg-gray-800 p-2 rounded-md text-xs">
          <span>Status</span>
          <span className="text-green-500">Active</span>
        </div>
      </div>
    </div>
  );
}

