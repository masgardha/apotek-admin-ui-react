export const STORAGE_KEY = {
  token: 'ksj_tkn_dfkjjkdfjkd',
  user: 'ksj_us_lkdjfslfhlfdshklj'

}

export function setStorage(key: string, data: any) {
  localStorage.setItem(key, btoa(JSON.stringify(data)))
}

export function setStorageToken(key: string, token: string) {
  localStorage.setItem(key, btoa(JSON.stringify(token)))
}

export function getStorage(key: string) {
  const data = localStorage.getItem(key)
  return data ? JSON.parse(atob(data)) : null
}

export function removeStorage(key: string) {
  localStorage.removeItem(key)
}