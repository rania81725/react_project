import React, { useState, useEffect,useMemo } from 'react';
import api from '../../api/axios';
const AdminUsers = () => {

  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

useEffect(() => {
document.title = 'Recherche : ${searchTerm}';}, [searchTerm]);
useEffect(() => { if (searchTerm) {
localStorage.setItem('lastSearch', searchTerm); } }, [searchTerm]);


useEffect(() => {
const fetchUsers = async () => {
try { const response = await api.get("/users");
// baseURL + "/users"
setUsers(response.data.data || []); }
catch (error) {
console.error("Erreur de réseau"

, error);

setUsers([]); }
};
fetchUsers(); }, []);

const filteredUsers = useMemo(() => {
return users.filter(user =>
user.first_name.toLowerCase().includes(searchTerm.toLowerCase())
);
}, [users, searchTerm]);
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">
        Gestion des Utilisateurs
      </h1>
      recherche : <input
type="text"
value={searchTerm}
onChange={e => setSearchTerm(e.target.value)}
placeholder="Rechercher...
"

/>

      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nom</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Rôle</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>

          <tbody className="bg-white divide-y divide-gray-200">
            {filteredUsers.map((user) => (
              <tr key={user.id}>
                
                {/* NOM = first_name + last_name */}
                <td className="px-6 py-4 whitespace-nowrap">
                  {user.first_name} {user.last_name}
                </td>
                
                <td className="px-6 py-4 whitespace-nowrap">
                  {user.email}
                </td>

                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                    User
                  </span>
                </td>

                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button className="text-indigo-600 hover:text-indigo-900 mr-3">Modifier</button>
                  <button className="text-red-600 hover:text-red-900">Supprimer</button>
                </td>

              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
};

export default AdminUsers;