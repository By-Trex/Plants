/* eslint-disable react/react-in-jsx-scope */
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

import { BackHandler } from 'react-native'
import { MODAL_TIMING } from './Modal'
import ModalWrapper from './Modal.global.wrapper'

export interface ModalContextProps {
  openModal  : (modal: ModalContextProps['modal']) => void
  closeModal : () => void
  clearModal : () => void
  modal: {
    content : React.ReactNode
    sticky?: {
      bottom? : React.ReactNode
      top?    : React.ReactNode
    }
  } | null
  visible: boolean
}

export const ModalContext = createContext<ModalContextProps>({
  openModal  : () => null,
  closeModal : () => null,
  clearModal : () => null,
  modal      : null,
  visible    : false
})

export const useModal = () => useContext(ModalContext)

const ModalProvider = ({ children }) => {
  const [ modal, setModal ] = useState<ModalContextProps['modal']>(null)
  const [ visible, setVisible ] = useState(false)

  const handleBackPress = useCallback(() => {
    if(visible){
      setVisible(false)

      return true
    }

    return false
  },[ visible ]);

  useEffect(() => {
    const listener = BackHandler.addEventListener('hardwareBackPress', handleBackPress)

    return listener.remove
  }, [ visible ])

  const openModal = useCallback((modal: ModalContextProps['modal']) => {
    setVisible(true)
    setModal(modal)
  }, [])

  const closeModal = useCallback(() => {
    setVisible(false)
    setTimeout(() => {
      clearModal?.()
    }, MODAL_TIMING)
  }, [])

  const clearModal = useCallback(() => {
    setModal?.(null)
  }, [])

  const memoized = useMemo(() => children, [ children ])

  return (
    <ModalContext.Provider value={{ openModal, closeModal, modal, visible, clearModal }}>
      {memoized}
      <ModalWrapper />
    </ModalContext.Provider>
  )
}

export default React.memo(ModalProvider)
