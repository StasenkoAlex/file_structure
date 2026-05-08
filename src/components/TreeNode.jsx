import { useState } from 'react'

function TreeNode({ name, node, forceOpen = false }) {
  const isFolder = node.type === 'folder'
  const [isOpen, setIsOpen] = useState(false)
  const isExpanded = forceOpen || isOpen

  if (!isFolder) {
    return (
      <li className="tree-node">
        <span className="tree-label">📄 {name}</span>
      </li>
    )
  }

  const children = Object.entries(node.children ?? {})

  return (
    <li className="tree-node">
      <button
        type="button"
        className="folder-toggle"
        onClick={() => setIsOpen((prevOpen) => !prevOpen)}
      >
        <span>{isExpanded ? '📂' : '📁'}</span>
        <span>{name}</span>
      </button>

      {isExpanded && children.length > 0 && (
        <ul className="tree-list">
          {children.map(([childName, childNode]) => (
            <TreeNode
              key={childName}
              name={childName}
              node={childNode}
              forceOpen={forceOpen}
            />
          ))}
        </ul>
      )}
    </li>
  )
}

export default TreeNode
