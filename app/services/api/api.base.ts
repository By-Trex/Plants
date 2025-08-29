import DeviceInfo from 'react-native-device-info'
import uuid from 'react-native-uuid'
import { type RequestHeader } from './api.types'

const SESSION_ID = uuid.v4() as string
let DEVICE_ID = ''
let DEVICE_MODEL = ''
let APP_VERSION = ''
let USER_AGENT = ''

void (async () => {
  DEVICE_ID = await DeviceInfo.getUniqueId()
  DEVICE_MODEL = await DeviceInfo.getModel()
  APP_VERSION = await DeviceInfo.getVersion()
  USER_AGENT = await DeviceInfo.getUserAgent()
})()

const getBaseHeaderConfig = (): RequestHeader => ({

})

export {getBaseHeaderConfig}


