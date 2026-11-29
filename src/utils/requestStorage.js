
const STORAGE_KEY = 'ecocare-requests'

function normalizeReference(value) {
  return typeof value === 'string' ? value.trim().toUpperCase() : ''
}

function readStorage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    const parsed = saved ? JSON.parse(saved) : []

    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function writeStorage(requests) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(requests))
    return true
  } catch {
    return false
  }
}

export function getRequests() {
  return readStorage()
}

export function saveRequest(request) {
  const requests = readStorage()
  const updatedRequests = [request, ...requests]

  if (!writeStorage(updatedRequests)) {
    throw new Error('Your request could not be saved in this browser.')
  }

  return updatedRequests
}

export function findRequest(referenceNumber) {
  const target = normalizeReference(referenceNumber)

  if (!target) return null

  return (
    readStorage().find(
      (request) =>
        normalizeReference(request?.referenceNumber) === target,
    ) || null
  )
}

export function updateRequestStatus(referenceNumber, status) {
  const target = normalizeReference(referenceNumber)

  const updatedRequests = readStorage().map((request) =>
    normalizeReference(request?.referenceNumber) === target
      ? { ...request, status, updatedAt: new Date().toISOString() }
      : request,
  )

  if (!writeStorage(updatedRequests)) {
    throw new Error('The request status could not be updated.')
  }

  return updatedRequests
}
