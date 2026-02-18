
const Input = ({ label, type = 'text', name, value, onChange, placeholder, required = false, error, ...props }) => {
    return (
        <div className="w-full">
            {label && (
                <label className="block text-sm font-medium text-gray-400 mb-1.5 ml-1">
                    {label} {required && <span className="text-[#D4AF37]">*</span>}
                </label>
            )}
            <input
                type={type}
                name={name}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                required={required}
                className={`input-field ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}`}
                {...props}
            />
            {error && (
                <p className="mt-1 text-xs text-red-400 ml-1 animate-fade-in">{error}</p>
            )}
        </div>
    );
};

export default Input;
