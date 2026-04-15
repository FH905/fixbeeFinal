import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { X } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const { login } = useAuth();
  const [role, setRole] = useState<'customer' | 'expert'>('customer');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleLogin = async () => {
    setLoading(true);
    try {
      await login(role);
      onClose();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-card border border-border rounded-2xl w-full max-w-md overflow-hidden shadow-2xl relative">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-text-secondary hover:text-text-primary p-1"
        >
          <X className="w-5 h-5" />
        </button>
        
        <div className="p-8">
          <h2 className="text-2xl font-bold mb-2 text-text-primary">Welcome to FixBee</h2>
          <p className="text-text-secondary mb-8 text-sm">Sign in to book services or offer your expertise in Cyberjaya.</p>
          
          <div className="flex bg-base border border-border rounded-lg p-1 mb-6">
            <button
              className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${role === 'customer' ? 'bg-card text-text-primary shadow-sm' : 'text-text-secondary hover:text-text-primary'}`}
              onClick={() => setRole('customer')}
            >
              I need a service
            </button>
            <button
              className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${role === 'expert' ? 'bg-card text-text-primary shadow-sm' : 'text-text-secondary hover:text-text-primary'}`}
              onClick={() => setRole('expert')}
            >
              I am an expert
            </button>
          </div>
          
          <button
            onClick={handleLogin}
            disabled={loading}
            className="w-full bg-primary text-[#050505] font-medium py-3 rounded-lg flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
          >
            {loading ? 'Signing in...' : 'Continue with Google'}
          </button>
          
          <p className="text-xs text-center text-text-secondary mt-6">
            By continuing, you agree to our Terms of Service and Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;