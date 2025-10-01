// SearchInput.jsx

import { MagnifyingGlassIcon } from '@heroicons/react/24/solid';

const SearchInput = ({ placeholder, onChange, value }) => {
  return (
    <div className="relative w-full">
      <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
        <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
      </div>
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder || "Search..."}
        className="w-full pe-10 pl-4 py-2 border-1 border-[#006D95] rounded focus:outline-none focus:ring-1 focus:ring-[#006D95] focus:border-[#006D95]"
      />
    </div>
  );
};

export default SearchInput;
