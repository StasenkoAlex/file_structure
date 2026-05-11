import { useEffect, useState } from 'react'

function SearchInput({ onDebouncedChange, delay = 350 }) {
  const [value, setValue] = useState('')

  useEffect(() => {
    const timerId = setTimeout(() => {
      onDebouncedChange(value.trim())
    }, delay)

    return () => clearTimeout(timerId)
  }, [value, delay, onDebouncedChange])

  return (
    <div className="search-box">
      <input
        type="text"
        className="search-input"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Search folder or file..."
        aria-label="Search folder or file"
      />
    </div>
  )
}

export default SearchInput
