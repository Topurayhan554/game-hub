import React, { use } from "react";
import { AuthContext } from "../context/AuthContext";
import { toast } from "react-toastify";

const MyProfile = () => {
  const { updateProfileFunc } = use(AuthContext);

  const handleUpdateProfile = (e) => {
    e.preventDefault();
    const displayName = e.target.name?.value;
    const photoURL = e.target.photo?.value;

    // console.log({ displayName, photoURL });

    if (displayName.length < 6) {
      toast.error("Display name must be at least 6 characters long!");
      return;
    }

    updateProfileFunc(displayName, photoURL)
      .then((res) => {
        e.target.reset();
        toast.success("Profile updated successfully!");
      })
      .catch((error) => {
        console.error("Error updating profile:", error.message);
        toast?.error(error.message);
      });
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <title>My Profile</title>
      <div className="border border-gray-100 px-6 py-10 shadow-2xl bg-[#0f172a] text-white rounded-md">
        <h2 className="text-2xl mb-4 font-semibold">Update Your Profile</h2>
        <form
          onSubmit={handleUpdateProfile}
          className="flex flex-col gap-3 w-72"
        >
          {/* name */}
          <label className="label">Name</label>
          <input
            type="text"
            name="name"
            required
            className="input"
            placeholder="Your name"
          />

          {/* Photo url */}
          <label className="label">Photo</label>
          <input
            type="text"
            name="photo"
            required
            className="input"
            placeholder="photo url"
          />
          <button
            type="submit"
            className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          >
            Update Information
          </button>
        </form>
      </div>
    </div>
  );
};

export default MyProfile;
