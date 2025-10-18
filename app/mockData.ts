export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: 'active' | 'inactive';
  joinDate: string;
}

export const mockUsers: User[] = [
  {
    id: 1,
    name: 'John Smith',
    email: 'john.smith@example.com',
    role: 'Admin',
    status: 'active',
    joinDate: '2025-01-15'
  },
  {
    id: 2,
    name: 'Sarah Johnson',
    email: 'sarah.j@example.com',
    role: 'User',
    status: 'active',
    joinDate: '2025-02-20'
  },
  {
    id: 3,
    name: 'Mike Wilson',
    email: 'mike.w@example.com',
    role: 'Editor',
    status: 'inactive',
    joinDate: '2025-03-10'
  },
  {
    id: 4,
    name: 'Lisa Brown',
    email: 'lisa.b@example.com',
    role: 'User',
    status: 'active',
    joinDate: '2025-04-05'
  },
  {
    id: 5,
    name: 'David Chen',
    email: 'david.c@example.com',
    role: 'User',
    status: 'inactive',
    joinDate: '2025-05-01'
  },
  {
    id: 6,
    name: 'Emma Davis',
    email: 'emma.d@example.com',
    role: 'Editor',
    status: 'active',
    joinDate: '2025-05-15'
  },
  {
    id: 7,
    name: 'James Wilson',
    email: 'james.w@example.com',
    role: 'User',
    status: 'active',
    joinDate: '2025-06-01'
  },
  {
    id: 8,
    name: 'Maria Garcia',
    email: 'maria.g@example.com',
    role: 'Admin',
    status: 'active',
    joinDate: '2025-06-15'
  },
  {
    id: 9,
    name: 'Robert Taylor',
    email: 'robert.t@example.com',
    role: 'User',
    status: 'inactive',
    joinDate: '2025-07-01'
  },
  {
    id: 10,
    name: 'Anna Kim',
    email: 'anna.k@example.com',
    role: 'Editor',
    status: 'active',
    joinDate: '2025-07-15'
  },
  {
    id: 11,
    name: 'Thomas Anderson',
    email: 't.anderson@example.com',
    role: 'User',
    status: 'active',
    joinDate: '2025-08-01'
  },
  {
    id: 12,
    name: 'Sofia Martinez',
    email: 'sofia.m@example.com',
    role: 'User',
    status: 'active',
    joinDate: '2025-08-15'
  },
  {
    id: 13,
    name: 'William Lee',
    email: 'william.l@example.com',
    role: 'Editor',
    status: 'inactive',
    joinDate: '2025-09-01'
  },
  {
    id: 14,
    name: 'Olivia White',
    email: 'olivia.w@example.com',
    role: 'User',
    status: 'active',
    joinDate: '2025-09-15'
  },
  {
    id: 15,
    name: 'Daniel Brown',
    email: 'daniel.b@example.com',
    role: 'Admin',
    status: 'active',
    joinDate: '2025-10-01'
  },
  {
    id: 16,
    name: 'Emily Clark',
    email: 'emily.c@example.com',
    role: 'User',
    status: 'inactive',
    joinDate: '2025-10-15'
  },
  {
    id: 17,
    name: 'Michael Ross',
    email: 'michael.r@example.com',
    role: 'Editor',
    status: 'active',
    joinDate: '2025-11-01'
  },
  {
    id: 18,
    name: 'Julia Zhang',
    email: 'julia.z@example.com',
    role: 'User',
    status: 'active',
    joinDate: '2025-11-15'
  }
];