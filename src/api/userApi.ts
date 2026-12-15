import { axiosInstance } from './axiosInstance'

interface LoginResponse {
  email: string
  name?: string | undefined
  picture?: string | undefined
  createdAt?: string
  updatedAt?: string
  token: string
}

export const userApi = {
  getUser: () => {
    return axiosInstance.get('/user/')
  },
  postLogin: (credential: string) => {
    return axiosInstance.post<LoginResponse>('/user/login', { credential })
  },
  postCheckToken: () => {
    return axiosInstance.post<LoginResponse | false>('/user/checkToken')
  },
  postLogout: () => {
    return axiosInstance.post('/user/logout')
  },
}
