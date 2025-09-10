import { useEffect, useState } from 'react';
import { db, auth } from './firebaseConfig';
import {
  collection,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
  setDoc,
  getDoc
} from 'firebase/firestore';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import AdminLogin from './AdminLogin';
import './AdminPanel.css';

function AdminPanel() {
  const [candies, setCandies] = useState([]);
  const [newCandy, setNewCandy] = useState({ name: '', stock: 0, imageUrl: '', price: 0 });
  const [isOpen, setIsOpen] = useState(true);
  const [user, setUser] = useState(null);

  // Auth state
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
    });
    return () => unsub();
  }, []);

  // Fetch data
  useEffect(() => {
    if (user) fetchData();
  }, [user]);

  const fetchData = async () => {
    const candySnap = await getDocs(collection(db, 'candies'));
    const configSnap = await getDoc(doc(db, 'config', 'shop'));

    setCandies(candySnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    setIsOpen(configSnap.exists() ? configSnap.data().isOpen : true);
  };

  const updateCandy = async (id, field, value) => {
    await updateDoc(doc(db, 'candies', id), { [field]: value });
    fetchData();
  };

  const deleteCandy = async (id) => {
    await deleteDoc(doc(db, 'candies', id));
    fetchData();
  };

const addCandy = async () => {
  if (!newCandy.name) return alert('Candy must have a name');

  const candyId = newCandy.name.trim().toLowerCase().replace(/\s+/g, '-');
  const candyRef = doc(db, 'candies', candyId);

  try {
    const existing = await getDoc(candyRef);
    const existingData = existing.exists() ? existing.data() : {};

    await setDoc(
      candyRef,
      {
 
        name: newCandy.name.trim(),
        stock: Number(newCandy.stock) || 0,
        price: Number(newCandy.price) || 0,
        imageUrl: (newCandy.imageUrl || '').trim(),

       
        reserved: existingData.reserved ?? 0,            
        reservations: existingData.reservations ?? {},   

         
        updatedAt: new Date(),
      },
      { merge: true }  
    );

    setNewCandy({ name: '', stock: 0, imageUrl: '', price: 0 });
    fetchData();
  } catch (err) {
    console.error('Error adding candy:', err);
    alert('❌ Failed to add candy');
  }
};


  const toggleShop = async () => {
    const ref = doc(db, 'config', 'shop');
    await updateDoc(ref, { isOpen: !isOpen });
    setIsOpen(prev => !prev);
  };

  const handleLogout = () => {
    signOut(auth);
    setUser(null);
  };

  if (!user) {
    return <AdminLogin onLogin={() => setUser(auth.currentUser)} />;
  }

  return (
    <div className="admin-panel">
      <h1>Admin Panel 🍭</h1>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
        <button onClick={handleLogout}>🚪 Logout</button>
        <button onClick={toggleShop}>
          {isOpen ? '🔴 Close Shop' : '🟢 Open Shop'}
        </button>
      </div>

      <div className="add-candy">
        <h2>Add New Candy</h2>
        <input placeholder="Name" value={newCandy.name} onChange={e => setNewCandy({ ...newCandy, name: e.target.value })} />
        <input placeholder="Stock" type="number" value={newCandy.stock} onChange={e => setNewCandy({ ...newCandy, stock: parseInt(e.target.value) })} />
        <input placeholder="Price" type="number" value={newCandy.price} onChange={e => setNewCandy({ ...newCandy, price: parseFloat(e.target.value) })} />
        <input placeholder="Image URL" value={newCandy.imageUrl} onChange={e => setNewCandy({ ...newCandy, imageUrl: e.target.value })} />
        <button onClick={addCandy}>➕ Add Candy</button>
      </div>

      <h2>Inventory</h2>
      {candies.map(c => (
        <div className="inventory-item" key={c.id}>
          <strong>{c.name}</strong>
          <div>
            Stock:
            <input type="number" value={c.stock} onChange={e => updateCandy(c.id, 'stock', parseInt(e.target.value))} />
          </div>
          <div>
            Price:
            <input type="number" value={c.price} onChange={e => updateCandy(c.id, 'price', parseFloat(e.target.value))} />
          </div>
          <div>
            Image:
            <input value={c.imageUrl} onChange={e => updateCandy(c.id, 'imageUrl', e.target.value)} />
          </div>
          <button onClick={() => deleteCandy(c.id)}>❌ Delete</button>
        </div>
      ))}
    </div>
  );
}

export default AdminPanel;
