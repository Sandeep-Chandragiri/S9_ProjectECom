import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import Input from '../components/Input';
import { Loader2 } from 'lucide-react';

export const Login = () => {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [error, setError] = useState('');

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        // Simulate network delay for premium feel
        await new Promise(resolve => setTimeout(resolve, 800));

        const result = login(formData.email, formData.password);
        if (result.success) {
            toast.success('Welcome back to XAVION');
            navigate('/');
        } else {
            setError(result.message);
            toast.error(result.message);
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[85vh] flex flex-col items-center justify-center px-4 py-12">
            <div className="w-full max-w-md card-gloss p-8 rounded-3xl animate-slide-up border border-[#2A2A2A]">
                <h2 className="text-3xl font-bold text-center mb-2 text-white">Sign In</h2>
                <p className="text-gray-400 text-center mb-8">Access your premium account</p>

                {error && (
                    <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-sm text-center">
                        {error}
                    </div>
                )}

                <form onSubmit={handleLogin} className="space-y-5">
                    <Input
                        label="Email or Username"
                        type="text"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        required
                    />
                    <Input
                        label="Password"
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="••••••••"
                        required
                    />

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full btn-primary py-3.5 rounded-xl mt-6 text-lg shadow-lg shadow-[#D4AF37]/10 flex items-center justify-center"
                    >
                        {loading ? <Loader2 className="animate-spin" /> : 'Login'}
                    </button>
                </form>

                <p className="mt-8 text-gray-500 text-center text-sm">
                    New to XAVION? <Link to="/register" className="text-[#D4AF37] font-bold hover:underline">Create Account</Link>
                </p>
            </div>
        </div>
    );
};

export const Register = () => {
    const { register } = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});

    const [formData, setFormData] = useState({
        name: '',
        username: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: '',
        gender: '',
        dob: '',
        address: '',
        city: '',
        state: '',
        pincode: '',
        terms: false
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
        // Clear error when user types
        if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
    };

    const validateForm = () => {
        const newErrors = {};
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^[0-9]{10}$/;
        const pincodeRegex = /^[0-9]{4,6}$/;

        if (!formData.name.trim()) newErrors.name = 'Full name is required';
        if (!formData.username.trim()) newErrors.username = 'Username is required';

        if (!formData.email || !emailRegex.test(formData.email)) {
            newErrors.email = 'Valid email is required';
        }

        if (!formData.phone || !phoneRegex.test(formData.phone)) {
            newErrors.phone = 'Enter valid 10-digit number';
        }

        if (formData.password.length < 6) {
            newErrors.password = 'Min 6 chars required';
        }

        if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }

        if (!formData.gender) newErrors.gender = 'Selection required';
        if (!formData.dob) newErrors.dob = 'Date of birth required';
        if (!formData.address.trim()) newErrors.address = 'Address required';
        if (!formData.city.trim()) newErrors.city = 'City required';
        if (!formData.state.trim()) newErrors.state = 'State required';

        if (!formData.pincode || !pincodeRegex.test(formData.pincode)) {
            newErrors.pincode = 'Valid pincode required';
        }

        if (!formData.terms) {
            newErrors.terms = 'You must accept the terms';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        if (!validateForm()) {
            toast.error('Please fix the errors');
            return;
        }

        setLoading(true);
        // Simulate premium processing delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Remove confirmPassword and terms before sending
        const { confirmPassword, terms, ...submitData } = formData;

        const result = register(submitData);

        if (result.success) {
            toast.success('Registration successful! Welcome to XAVION.');
            navigate('/login');
        } else {
            toast.error(result.message);
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen py-12 px-4 flex justify-center items-start">
            <div className="w-full max-w-3xl card-gloss p-8 md:p-10 rounded-[2rem] animate-slide-up border border-[#2A2A2A]">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-2 text-white">Join XAVION</h2>
                <p className="text-gray-400 text-center mb-10">Experience luxury shopping redefined</p>

                <form onSubmit={handleRegister} className="space-y-8">
                    {/* Personal Info Section */}
                    <div className="space-y-4">
                        <h3 className="text-[#D4AF37] font-semibold text-lg border-b border-[#2A2A2A] pb-2">Personal Details</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <Input label="Full Name" name="name" value={formData.name} onChange={handleChange} error={errors.name} required />
                            <Input label="Username" name="username" value={formData.username} onChange={handleChange} error={errors.username} required />
                            <Input label="Email Address" type="email" name="email" value={formData.email} onChange={handleChange} error={errors.email} required placeholder="you@xavion.com" />
                            <Input label="Phone Number" type="tel" name="phone" value={formData.phone} onChange={handleChange} error={errors.phone} required maxLength="10" />

                            <div className="w-full">
                                <label className="block text-sm font-medium text-gray-400 mb-1.5 ml-1">Gender <span className="text-[#D4AF37]">*</span></label>
                                <select
                                    name="gender"
                                    value={formData.gender}
                                    onChange={handleChange}
                                    className={`input-field appearance-none ${errors.gender ? 'border-red-500' : ''}`}
                                >
                                    <option value="" disabled>Select Gender</option>
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                    <option value="Other">Other</option>
                                </select>
                                {errors.gender && <p className="mt-1 text-xs text-red-400 ml-1">{errors.gender}</p>}
                            </div>

                            <Input label="Date of Birth" type="date" name="dob" value={formData.dob} onChange={handleChange} error={errors.dob} required />
                        </div>
                    </div>

                    {/* Address Section */}
                    <div className="space-y-4">
                        <h3 className="text-[#D4AF37] font-semibold text-lg border-b border-[#2A2A2A] pb-2">Address Details</h3>
                        <Input label="Street Address" name="address" value={formData.address} onChange={handleChange} error={errors.address} required />
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                            <Input label="City" name="city" value={formData.city} onChange={handleChange} error={errors.city} required />
                            <Input label="State" name="state" value={formData.state} onChange={handleChange} error={errors.state} required />
                            <Input label="Pincode" name="pincode" value={formData.pincode} onChange={handleChange} error={errors.pincode} required maxLength="6" />
                        </div>
                    </div>

                    {/* Security Section */}
                    <div className="space-y-4">
                        <h3 className="text-[#D4AF37] font-semibold text-lg border-b border-[#2A2A2A] pb-2">Security</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <Input label="Password" type="password" name="password" value={formData.password} onChange={handleChange} error={errors.password} required placeholder="Min 6 characters" />
                            <Input label="Confirm Password" type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} error={errors.confirmPassword} required />
                        </div>
                    </div>

                    <div className="flex items-center space-x-3 pt-2">
                        <input
                            type="checkbox"
                            name="terms"
                            id="terms"
                            checked={formData.terms}
                            onChange={handleChange}
                            className="w-5 h-5 rounded border-gray-600 text-[#D4AF37] focus:ring-[#D4AF37] bg-transparent"
                        />
                        <label htmlFor="terms" className="text-gray-400 text-sm">
                            I accept the <a href="#" className="text-[#D4AF37] hover:underline">Terms & Conditions</a> and <a href="#" className="text-[#D4AF37] hover:underline">Privacy Policy</a>
                        </label>
                    </div>
                    {errors.terms && <p className="text-xs text-red-400 ml-1">{errors.terms}</p>}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full btn-primary py-4 rounded-xl text-lg font-bold shadow-xl shadow-[#D4AF37]/20 flex items-center justify-center mt-6"
                    >
                        {loading ? <Loader2 className="animate-spin" /> : 'Create Account'}
                    </button>
                </form>

                <p className="mt-8 text-gray-500 text-center text-sm">
                    Already a member? <Link to="/login" className="text-[#D4AF37] font-bold hover:underline">Sign In</Link>
                </p>
            </div>
        </div>
    );
};
