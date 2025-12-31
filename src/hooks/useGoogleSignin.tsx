import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export const useGoogleSignIn = () => {
  const { signIn, isLoading, error } = useAuth();
  const [localLoading, setLocalLoading] = useState(false);

  const handleSignIn = async () => {
    setLocalLoading(true);
    try {
      const result = await signIn();
      return result;
    } finally {
      setLocalLoading(false);
    }
  };

  return {
    signIn: handleSignIn,
    isLoading: isLoading || localLoading,
    error,
  };
};
