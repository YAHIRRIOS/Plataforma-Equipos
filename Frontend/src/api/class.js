import { api } from "./api";

export const apiCreateClass = async (formData) => {
  try {
    return await api.post('/class', formData)
  } catch (e) {
    console.error('Error desde el api:', e)
    throw e
  }
}

export const apiJoinClass = async (formData) => {
  return await api.post('/class/join', formData)

}

export const apigetClasses = async () => {
  const get = await api.get('/class')
  return get
}