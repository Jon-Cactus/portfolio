import { useEffect, useState } from 'react'

// Works out which section is on screen, so the navbar can highlight its link.
// `ids` is the list of section ids, in page order, e.g. ['about', 'projects'].
// Returns the id of the current section, or '' while you're at the top (the hero).

export default function useActiveSection(ids) {
  const [activeId, setActiveId] = useState('')

  useEffect(() => {
    function update() {
      // A section counts as "current" once its top passes a line
      // a third of the way down the screen
      const line = window.innerHeight / 3
      let current = ''

      for (const id of ids) {
        const section = document.getElementById(id)
        if (section && section.getBoundingClientRect().top <= line) {
          current = id
        }
      }

      // At the very bottom of the page, the last section counts as current,
      // even if it is too short to reach the line
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      if (atBottom) {
        current = ids[ids.length - 1]
      }

      setActiveId(current)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)

    // Clean up when the component is removed
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [ids])

  return activeId
}
