import React, { useState } from 'react';

interface LoginProps {
  onLogin: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  // Toggle between 'signin' and 'signup' modes
  const [isSignUp, setIsSignUp] = useState(false);
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isSignUp) {
      // Flow: After Signup -> Direct to Sign In page
      alert("Account created successfully! Please Sign In.");
      setIsSignUp(false); // This switches the view to the Login form
    } else {
      // Flow: After Signin -> Direct to Home page
      if (email && password) {
        onLogin();
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#f0fdf4] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 border border-[#bbf7d0]">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-[#059669] rounded-full mb-4 text-white text-3xl">
            🌿
          </div>
          <h2 className="text-3xl font-bold text-[#064e3b]">AyurTech Pro</h2>
          <p className="text-slate-500 mt-2">
            {isSignUp ? "Create your account" : "Welcome back, Please sign in"}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {isSignUp && (
            <div>
              <label className="block text-sm font-medium text-[#064e3b] mb-1">Full Name</label>
              <input 
                type="text" 
                required 
                className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-[#059669] focus:border-transparent outline-none transition"
                placeholder="Ansh Gupta"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          )}
          
          <div>
            <label className="block text-sm font-medium text-[#064e3b] mb-1">Email Address</label>
            <input 
              type="email" 
              required 
              className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-[#059669] focus:border-transparent outline-none transition"
              placeholder="anshg@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-[#064e3b] mb-1">Password</label>
            <input 
              type="password" 
              required 
              className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-[#059669] focus:border-transparent outline-none transition"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button 
            type="submit" 
            className="w-full bg-[#059669] hover:bg-[#047857] text-white font-bold py-3 rounded-lg transition-transform active:scale-95 shadow-md"
          >
            {isSignUp ? "Sign Up" : "Sign In"}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-slate-500">
          {isSignUp ? "Already have an account?" : "Don't have an account?"} 
          <button 
            onClick={() => setIsSignUp(!isSignUp)}
            className="text-[#059669] font-semibold ml-1 hover:underline focus:outline-none"
          >
            {isSignUp ? "Sign In" : "Sign Up"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;