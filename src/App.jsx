import './App.css'
import TreeNode from './components/TreeNode'
import { useState, useEffect } from 'react'
import SearchInput from './components/SearchInput'

function filterNode(name, node, searchQuery) {
  const normalizedName = name.toLowerCase()
  const isNameMatch = normalizedName.includes(searchQuery)

  if (node.type === 'file') {
    return isNameMatch ? node : null
  }

  const entries = Object.entries(node.children ?? {})
  const filteredChildren = entries.reduce((acc, [childName, childNode]) => {
    const match = filterNode(childName, childNode, searchQuery)
    if (match) {
      acc[childName] = match
    }
    return acc
  }, {})

  if (isNameMatch) {
    return node
  }

  if (Object.keys(filteredChildren).length > 0) {
    return {
      ...node,
      children: filteredChildren,
    }
  }

  return null
}

function App() {

    const [treeData, setTreeData] = useState(null)
    const [error, setError] = useState(null)
    const [searchQuery, setSearchQuery] = useState('')
    const [isLoading, setIsLoading] = useState(true)  

    useEffect(() => {
      fetch('http://localhost:3000/data')
        .then((response) => {
          if (!response.ok) {
            throw new Error(`Error ${response.status}: ${response.statusText}`)
          }
          return response.json()
        })
        .then((data) => {
          setTreeData(data)
          setIsLoading(false)
          setError(null)
        })
        .catch((error) => {
          console.log('Error fetching data:', error.message)
          setError(error.message)
          setIsLoading(false)
        })
    }, [])

  const hasSearchQuery = searchQuery.length > 0
  const rootEntries = Object.entries(treeData?.root ?? {})
  const visibleEntries = hasSearchQuery
    ? rootEntries.reduce((acc, [name, node]) => {
        const match = filterNode(name, node, searchQuery.toLowerCase())
        if (match) {
          acc.push([name, match])
        }
        return acc
      }, [])
    : rootEntries

  return (
    <main className="app">
      <h1>Project Structure Viewer</h1>
      <SearchInput onDebouncedChange={setSearchQuery} />
      <section className="tree-wrapper" aria-label="Project tree">
        {isLoading ? (
          <p>Loading...</p>
        ) : ( 
        <ul className="tree-list">
          {visibleEntries.map(([nodeName, nodeData]) => (
            <TreeNode
              key={nodeName}
              name={nodeName}
              node={nodeData}
                forceOpen={hasSearchQuery}
              />
            ))}
          </ul>
        )}
        {hasSearchQuery && visibleEntries.length === 0 && (
          <p className="empty">No folders or files found.</p>
        )}
        {error && <p className="error">{error}</p>}
      </section>
    </main>
  )
}

export default App
