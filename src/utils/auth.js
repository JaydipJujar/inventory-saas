// Save user during signup
export const signup = (user) => {
  localStorage.setItem("user", JSON.stringify(user));
};

// Check login credentials
export const login = (email, password) => {
  const savedUser = JSON.parse(localStorage.getItem("user"));

  if (!savedUser) return false;

  return savedUser.email === email && savedUser.password === password;
};

// Check if user is logged in
export const isAuthenticated = () => {
  return localStorage.getItem("user") !== null;
};

// Logout user
export const logout = () => {
  localStorage.removeItem("user");
};
