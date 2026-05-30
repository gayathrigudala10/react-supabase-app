import { HiSearch, HiX } from 'react-icons/hi';

export default function SearchBar({ value, onChange, placeholder = 'Search courses...' }) {
  return (
    <div className="relative">
      <HiSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-500" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="input-field !pl-12 !pr-10"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md text-surface-500 hover:text-white transition-colors"
        >
          <HiX className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
