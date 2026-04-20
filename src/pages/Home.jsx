
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import { useEffect, useState } from 'react';

export default function Home() {

  const { user, logout } = useAuth();
  const [adminData, setAdminData] = useState(null);
  useEffect(()=>{
    console.log("home component");
  },[])
  const callAdmin = async () => {
    try {
      const { data } = await api.get('/api/admin/stats');
      setAdminData(data);
    } catch (e) {
      alert('Admin only or unauthorized');
    }
  };

  return (
    <div style={{ padding: '1rem' }}>
      <h2>Welcome {user?.fullName || 'Guest'}</h2>
      {user ? (
        <>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Role:</strong> {user.role}</p>
          <button onClick={logout}>Logout</button>
          <hr />
          <button onClick={callAdmin}>Call Admin API</button>
          {adminData && <pre>{JSON.stringify(adminData, null, 2)}</pre>}
        </>
      ) : (
        <p>Please login or register.</p>
      )}
    </div>
  );
}
