import { MdSearch, MdClose } from 'react-icons/md';
import './SearchBar.css';

export default function SearchBar({ value, onChange, placeholder = 'Search transactions...' }) {
  return (
    <div className="searchbar">
      <MdSearch size={18} className="searchbar-icon" />
      <input
        type="text"
        className="searchbar-input"
        placeholder={placeholder}
        value={value}
        onChange={e => onChange(e.target.value)}
      />
      {value && (
        <button className="searchbar-clear" onClick={() => onChange('')}>
          <MdClose size={16} />
        </button>
      )}
    </div>
  );
}
