import React from 'react'
import { useParams } from 'react-router-dom'

const DocumentId = () => {
    const {id} = useParams()
  return (
    <div>DocumentId: {id}</div>
  )
}

export default DocumentId