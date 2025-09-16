// src/utils/adminManager.js

// Default admin user
const defaultAdmin = {
  userName: 'Admin',
  password: '123Nic12345',
  nicNo: '123456789V',
  role: 'super_admin'
};

// Initialize admin users in localStorage
export const initializeAdminUsers = () => {
  const existingAdmins = localStorage.getItem('adminUsers');
  if (!existingAdmins) {
    localStorage.setItem('adminUsers', JSON.stringify([defaultAdmin]));
  }
};

// Get all admin users
export const getAdminUsers = () => {
  const admins = localStorage.getItem('adminUsers');
  return admins ? JSON.parse(admins) : [defaultAdmin];
};

// Add new admin user
export const addAdminUser = (newAdmin) => {
  const admins = getAdminUsers();
  // Check if admin with same username or NIC already exists
  const exists = admins.some(
    admin => admin.userName === newAdmin.userName || admin.nicNo === newAdmin.nicNo
  );
  
  if (exists) {
    throw new Error('Admin with same username or NIC already exists');
  }

  const updatedAdmins = [...admins, { ...newAdmin, role: 'admin' }];
  localStorage.setItem('adminUsers', JSON.stringify(updatedAdmins));
  return updatedAdmins;
};

// Update admin user
export const updateAdminUser = (userName, updatedData) => {
  const admins = getAdminUsers();
  const adminIndex = admins.findIndex(admin => admin.userName === userName);

  if (adminIndex === -1) {
    throw new Error('Admin user not found');
  }

  // Don't allow updating super_admin role
  if (admins[adminIndex].role === 'super_admin') {
    throw new Error('Cannot update super admin user');
  }

  const updatedAdmins = admins.map((admin, index) => {
    if (index === adminIndex) {
      return { ...admin, ...updatedData };
    }
    return admin;
  });

  localStorage.setItem('adminUsers', JSON.stringify(updatedAdmins));
  return updatedAdmins;
};

// Delete admin user
export const deleteAdminUser = (userName) => {
  const admins = getAdminUsers();
  const adminToDelete = admins.find(admin => admin.userName === userName);

  if (!adminToDelete) {
    throw new Error('Admin user not found');
  }

  if (adminToDelete.role === 'super_admin') {
    throw new Error('Cannot delete super admin user');
  }

  const updatedAdmins = admins.filter(admin => admin.userName !== userName);
  localStorage.setItem('adminUsers', JSON.stringify(updatedAdmins));
  return updatedAdmins;
};

// Validate admin credentials
export const validateAdminCredentials = (userName, password, nicNo) => {
  const admins = getAdminUsers();
  return admins.find(
    admin => 
      admin.userName === userName && 
      admin.password === password && 
      admin.nicNo === nicNo
  );
};