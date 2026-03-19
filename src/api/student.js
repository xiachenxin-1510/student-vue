import axios from 'axios'

const getAuthHeaders = () => ({
  Authorization: `Bearer ${localStorage.getItem('token')}`
})

export function getStudentList() {
  return axios.get('/api/student/list', { headers: getAuthHeaders() })
}

export function getStudentPage(current, size) {
  return axios.get(`/api/student/page?current=${current}&size=${size}`, { headers: getAuthHeaders() })
}

export function getStudentById(id) {
  return axios.get(`/api/student/${id}`, { headers: getAuthHeaders() })
}

export function addStudent(data) {
  return axios.post('/api/student', data, { headers: getAuthHeaders() })
}

export function updateStudent(data) {
  return axios.put('/api/student', data, { headers: getAuthHeaders() })
}

export function deleteStudent(id) {
  return axios.delete(`/api/student/${id}`, { headers: getAuthHeaders() })
}

export function searchStudent(keyword) {
  return axios.get(`/api/student/search?keyword=${keyword}`, { headers: getAuthHeaders() })
}