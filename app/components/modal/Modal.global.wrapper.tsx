import React from 'react'
import Modal from './Modal'
import { useModal } from './Modal.context'

const GlobalModalWrapper = () => {
  const modal = useModal()

  return <Modal {...modal} />
}

export default React.memo(GlobalModalWrapper)
