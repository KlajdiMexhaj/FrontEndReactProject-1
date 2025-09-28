import React, { useState, FormEvent } from 'react';
import Card from './ui/Card';
import Button from './ui/Button';
import Input from './ui/Input';
import { LogoIcon } from '../constants';

interface AuthProps {
    onLogin: (name: string) => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin }) => {
    const [isLoginView, setIsLoginView] = useState(true);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = (event: FormEvent) => {
        event.preventDefault();
        setIsLoading(true);
        setTimeout(() => {
            const loginName = isLoginView ? 'Fitness Pro' : name;
            onLogin(loginName || 'Fitness Pro');
            setIsLoading(false);
        }, 1000);
    };


    return(
        <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-slate-900">
            <div className="flex items-center gap-3 text-3xl font-bold text-white mb-8">
                <LogoIcon className="h-10 w-10 text-cyan-400" />
                GymGenius
            </div>

            <Card className="w-full max-w-md">
                <h2 className="text-2xl font-bold text-center text-white mb-2">
                {isLoginView ? 'Welcome Back' : 'Create Your Account'}
                </h2>
                <p className="text-center text-slate-400 mb-6">
                    {isLoginView ? 'Log in to continue your fitness journey.' : 'Sign up to get your personalized paln.'}
                </p>
                <form onSubmit={handleSubmit} className="space-y-4" >
                    {!isLoginView && (
                        <Input 
                        id="name" 
                        label="Full Name" 
                        type="text" 
                        value={name} 
                        onChange={e => setName(e.target.value)} 
                        required 
                        />
                    )}
                    <Input 
                    id="email"
                    label="Email Adress"
                    type='email'
                    value={email}
                    onChange = {e => setName(e.target.value)}
                    required
                    />
                    <Input 
                    id="password" 
                    label="Password" 
                    type="password" 
                    value={password} 
                    onChange={e => setPassword(e.target.value)} 
                    required 
                    />
                    <div className="pt-2">
                        <Button type="submit" isLoading={isLoading} className="w-full">
                            {isLoginView ? 'Log In' : 'Sign Up'}
                        </Button>
                    </div>
                </form>
                <div className="mt-6 text-center">
                    <button
                    onClick={() => setIsLoading(!isLoginView)}
                    className="text-sm text-cyan-400 hover:text-cyan-300 font-medium"
                    >
                        {isLoginView ? "Don't have an account? Sign Up" : 'Already have an account? Log In'}
                    </button>
                </div>
            </Card>
        </div>
    );
};

export default Auth;