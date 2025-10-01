
const InputField = ({ placeholder, type, name, value, onChange, required }) => {
  return (
    
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        className='w-full px-5 py-1.5 rounded border-1 border-gray-700 focus:ring-1 focus:outline-none'
      />
    
  );
};

export default InputField;
