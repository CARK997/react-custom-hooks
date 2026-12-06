import { useState } from 'react'

export default function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue)

 function toggleValue() {
    setValue((prevValue) => !prevValue)
  }

  return [value, toggleValue]
}