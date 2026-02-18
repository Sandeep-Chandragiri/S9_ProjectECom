import { useState } from 'react';

const AuthForm = ({ title, buttonText, onSubmit, isRegister = false, error }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <div className="w-full max-w-md mx-auto glass-panel p-8 rounded-3xl animate-slide-up">
            <h2 className="text-3xl font-bold text-center mb-8">{title}</h2>

            {error && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm text-center">
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
                {isRegister && (
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1 ml-1">Full Name</label>
                        <input
                            type="text"
                            name="name"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="John Doe"
                            className="input-field"
                        />
                    </div>
                )}

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1 ml-1">Email Address</label>
                    <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className="input-field"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1 ml-1">Password</label>
                    <input
                        type="password"
                        name="password"
                        required
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="••••••••"
                        className="input-field"
                    />
                </div>

                <button type="submit" className="w-full btn-primary py-3 rounded-xl mt-4 text-lg shadow-lg shadow-black/10">
                    {buttonText}
                </button>
            </form>
        </div>
    );
};

export default AuthForm;
