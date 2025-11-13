import AdminDashboard from '../AdminDashboard';

export default function AdminDashboardExample() {
  const mockUsers = [
    { id: '1', username: 'trader_john', email: 'john@example.com', balance: 45230, holdingsValue: 12450, joinDate: '2025-10-15' },
    { id: '2', username: 'investor_sarah', email: 'sarah@example.com', balance: 38900, holdingsValue: 18750, joinDate: '2025-10-20' },
    { id: '3', username: 'day_trader_mike', email: 'mike@example.com', balance: 52100, holdingsValue: 5600, joinDate: '2025-10-28' },
    { id: '4', username: 'portfolio_emma', email: 'emma@example.com', balance: 41500, holdingsValue: 22300, joinDate: '2025-11-01' },
  ];

  return (
    <AdminDashboard 
      users={mockUsers}
      onUpdateUser={(id, updates) => console.log('Update user', id, updates)}
      onDeleteUser={(id) => console.log('Delete user', id)}
    />
  );
}
