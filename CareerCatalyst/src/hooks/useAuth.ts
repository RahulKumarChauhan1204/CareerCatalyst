import { useState, useEffect } from 'react';
import { UserAccount } from '@/src/types';

export function useAuth() {
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(() => {
    const saved = localStorage.getItem('resume_catalyst_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return !!localStorage.getItem('resume_catalyst_user');
  });

  const handleSignIn = (email: string, pass: string) => {
    const users: UserAccount[] = JSON.parse(localStorage.getItem('resume_catalyst_users') || '[]');
    const user = users.find(u => u.email === email && u.password === pass);
    
    if (user) {
      const sessionUser = { id: user.id, email: user.email };
      setCurrentUser(sessionUser);
      setIsAuthenticated(true);
      localStorage.setItem('resume_catalyst_user', JSON.stringify(sessionUser));
      return true;
    }
    return false;
  };

  const handleSignUp = (email: string, pass: string) => {
    const users: UserAccount[] = JSON.parse(localStorage.getItem('resume_catalyst_users') || '[]');
    if (users.find(u => u.email === email)) {
      throw new Error("Account already exists with this email.");
    }
    
    const newUser = { id: crypto.randomUUID(), email, password: pass };
    users.push(newUser);
    localStorage.setItem('resume_catalyst_users', JSON.stringify(users));
    
    const sessionUser = { id: newUser.id, email: newUser.email };
    setCurrentUser(sessionUser);
    setIsAuthenticated(true);
    localStorage.setItem('resume_catalyst_user', JSON.stringify(sessionUser));
  };

  const handleSignOut = () => {
    localStorage.removeItem('resume_catalyst_user');
    setCurrentUser(null);
    setIsAuthenticated(false);
  };

  return {
    currentUser,
    isAuthenticated,
    handleSignIn,
    handleSignUp,
    handleSignOut
  };
}
