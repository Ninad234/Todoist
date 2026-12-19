import { useState } from 'react';
import { User, KeyRound } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';

const Profile = () => {
  const { user, updateUser } = useAuth();

  // Profile form
  const [profileForm, setProfileForm] = useState({ name: user?.name || '', email: user?.email || '' });
  const [profileMsg, setProfileMsg] = useState('');
  const [profileError, setProfileError] = useState('');

  // Password form
  const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '', confirm: '' });
  const [pwMsg, setPwMsg] = useState('');
  const [pwError, setPwError] = useState('');

  const handleProfileChange = (e) => setProfileForm({ ...profileForm, [e.target.name]: e.target.value });

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setProfileMsg('');
    setProfileError('');

    if (!profileForm.name || !profileForm.email) {
      setProfileError('Name and email are required');
      return;
    }

    try {
      const res = await api.put('/auth/profile', profileForm);
      updateUser(res.data.user);
      setProfileMsg('Profile updated successfully');
    } catch (err) {
      setProfileError(err.response?.data?.message || 'Failed to update profile');
    }
  };

  const handlePwChange = (e) => setPwForm({ ...pwForm, [e.target.name]: e.target.value });

  const handlePwSubmit = async (e) => {
    e.preventDefault();
    setPwMsg('');
    setPwError('');

    if (!pwForm.currentPassword || !pwForm.newPassword) {
      setPwError('All password fields are required');
      return;
    }
    if (pwForm.newPassword.length < 6) {
      setPwError('New password must be at least 6 characters');
      return;
    }
    if (pwForm.newPassword !== pwForm.confirm) {
      setPwError('New passwords do not match');
      return;
    }

    try {
      await api.put('/auth/password', {
        currentPassword: pwForm.currentPassword,
        newPassword: pwForm.newPassword,
      });
      setPwMsg('Password updated successfully');
      setPwForm({ currentPassword: '', newPassword: '', confirm: '' });
    } catch (err) {
      setPwError(err.response?.data?.message || 'Failed to change password');
    }
  };

  const inputCls = 'w-full rounded border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500';

  return (
    <div className="mx-auto max-w-2xl space-y-6 px-4 py-6">
      {/* Edit profile */}
      <div className="rounded-lg bg-white p-6 shadow-md">
        <h2 className="mb-4 flex items-center gap-2 font-semibold">
          <User size={18} className="text-indigo-600" /> Profile Details
        </h2>

        {profileMsg && <div className="mb-3 rounded bg-green-50 px-3 py-2 text-sm text-green-700">{profileMsg}</div>}
        {profileError && <div className="mb-3 rounded bg-red-50 px-3 py-2 text-sm text-red-700">{profileError}</div>}

        <form onSubmit={handleProfileSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Name</label>
            <input name="name" value={profileForm.name} onChange={handleProfileChange} className={inputCls} />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Email</label>
            <input type="email" name="email" value={profileForm.email} onChange={handleProfileChange} className={inputCls} />
          </div>
          <button type="submit" className="rounded bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700">
            Save Profile
          </button>
        </form>
      </div>

      {/* Change password */}
      <div className="rounded-lg bg-white p-6 shadow-md">
        <h2 className="mb-4 flex items-center gap-2 font-semibold">
          <KeyRound size={18} className="text-indigo-600" /> Change Password
        </h2>

        {pwMsg && <div className="mb-3 rounded bg-green-50 px-3 py-2 text-sm text-green-700">{pwMsg}</div>}
        {pwError && <div className="mb-3 rounded bg-red-50 px-3 py-2 text-sm text-red-700">{pwError}</div>}

        <form onSubmit={handlePwSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Current Password</label>
            <input type="password" name="currentPassword" value={pwForm.currentPassword} onChange={handlePwChange} className={inputCls} />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">New Password</label>
            <input type="password" name="newPassword" value={pwForm.newPassword} onChange={handlePwChange} className={inputCls} />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Confirm New Password</label>
            <input type="password" name="confirm" value={pwForm.confirm} onChange={handlePwChange} className={inputCls} />
          </div>
          <button type="submit" className="rounded bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700">
            Update Password
          </button>
        </form>
      </div>
    </div>
  );
};

export default Profile;
