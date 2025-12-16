import { useEffect, useState } from "react";
import { getAdminProfile, updateAdminProfile } from "../../../api/adminApi";

export default function Profile() {
  const [admin, setAdmin] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const data = await getAdminProfile();
      setAdmin(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => setAdmin({ ...admin, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateAdminProfile(admin);
      alert("Profile updated!");
    } catch (err) {
      console.error(err);
      alert("Error updating profile");
    }
  };

  if (loading) return <div>Loading profile...</div>;

  return (
    <div>
      <h2>Admin Profile</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" value={admin.name || ""} onChange={handleChange} placeholder="Name" />
        <input name="email" value={admin.email || ""} onChange={handleChange} placeholder="Email" />
        <input name="phone" value={admin.phone || ""} onChange={handleChange} placeholder="Phone" />
        <button type="submit">Update Profile</button>
      </form>
    </div>
  );
}
