import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { DialogType, DialogView } from 'app/components/DialogView'
import { useModal } from 'app/components/modal/Modal.context'
import { setApiError } from 'app/store/actions/common'
import { type RootState } from 'app/store/store'

interface ErrorApiHandlerProps {
  children?: React.ReactNode
}

const ErrorApiHandler = (props: ErrorApiHandlerProps) => {
  const { children } = props
  const dispatch = useDispatch()
  const apiError = useSelector((state: RootState) => state.common.apiError)
  const { openModal, closeModal, visible } = useModal()

  useEffect(() => {
    if (!visible) {
      dispatch(setApiError(undefined))
    }
  }, [visible])

  const handleCloseModal = () => {
    closeModal()
  }

  useEffect(() => {
    const errorMessage =
      apiError !== undefined &&
      // eslint-disable-next-line no-unsafe-optional-chaining, @typescript-eslint/no-non-null-asserted-optional-chain
      (!apiError?.ok || 'error' in apiError?.data! || apiError?.data?.status === 'FAILURE' || apiError?.data?.data?.success === false) &&
      (apiError?.data?.message?.description ?? apiError?.data?.message ?? apiError?.problem ?? apiError?.data?.data?.message)

    const hasError = !!errorMessage

    if (hasError) {
      openModal({
        content: (
          <DialogView
            message={errorMessage}
            messageType={DialogType.error}
            onCancelPressed={handleCloseModal}
          // title={apiError?.originalError?.message}
          />
        ),
      })
    }
  }, [apiError])

  const memoized = React.useMemo(() => children, [children])

  return memoized
}

export default React.memo(ErrorApiHandler)
