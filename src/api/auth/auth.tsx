import axios from "axios"
import {configGlobal, getHeadersWithOutToken} from "../../config/ConfigGlobal"

let config = configGlobal()
let url = config.url

export async function postLogin(params: any) {
  try {
    const resp = await axios.post(url + `/login-admin`, params, {
      headers: getHeadersWithOutToken()
    })
    return resp.data
  } catch (error) {
    return null
  }
}

export async function getLogout() {
  try {
    const resp = await axios.get(url + `/logout`, {
      headers: getHeadersWithOutToken()
    })
    return resp.data
  } catch (error) {
    return null
  }
}
