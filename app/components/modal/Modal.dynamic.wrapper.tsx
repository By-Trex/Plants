import React, { forwardRef, useCallback, useImperativeHandle, useState } from 'react'
import Modal from './Modal'
import { type ModalContextProps } from './Modal.context'

interface ModalWrapperProps {
  modal: ModalContextProps['modal']
}

export interface ModalWrapperRef {
  openModal  : () => void
  closeModal : () => void
}

const ModalWrapper = (props: ModalWrapperProps, ref: React.Ref<ModalWrapperRef>) => {
  const { modal } = props
  const [ visible, setVisible ] = useState(false)

  const openModal = useCallback(() => {
    setVisible(true)
  }, [])

  const closeModal = useCallback(() => {
    setVisible(false)
  }, [])

  const clearModal = useCallback(() => {
    setVisible(false)
  }, [])

  useImperativeHandle(ref, () => ({
    openModal,
    closeModal
  }))

  return (
    <Modal
      isDynamicModal
      clearModal={clearModal}
      closeModal={closeModal}
      modal={modal}
      openModal={openModal}
      visible={visible}
    />
  )
}

export default forwardRef(ModalWrapper)
