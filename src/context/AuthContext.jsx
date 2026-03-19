import { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase/firebaseConfig';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // If Firebase isn't properly configured or there's an error in config
    // we still want to render the app instead of staying in a loading block.
    // For portfolio demo without real firebase, we can mock user login.
    let unsubscribe = () => {};
    
    try {
      unsubscribe = onAuthStateChanged(auth, (user) => {
        setCurrentUser(user);
        setLoading(false);
      });
    } catch (error) {
      console.warn("Firebase Auth Error: Please check your configuration.", error);
      setLoading(false);
    }
    
    return unsubscribe;
  }, []);

  const value = {
    currentUser,
    setCurrentUser // In case we want to mock login without real Firebase
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
