import type { Group } from '../types/group';

const rawBaseUrl = import.meta.env.VITE_API_BASE_URL ?? '';
const API_BASE_URL = rawBaseUrl.trim().replace(/\/+$/, '');

interface ErrorPayload {
  error?: string;
}

async function requestJson<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...init,
      headers: {
        'Content-Type': 'application/json',
        ...(init?.headers ?? {}),
      },
    });
  } catch {
    throw new Error('Không thể kết nối tới máy chủ. Vui lòng thử lại.');
  }

  if (!response.ok) {
    let message = 'Đã xảy ra lỗi. Vui lòng thử lại.';
    try {
      const payload = (await response.json()) as ErrorPayload;
      if (typeof payload.error === 'string' && payload.error.trim().length > 0) {
        message = payload.error;
      }
    } catch {
      // Keep default Vietnamese error message if response body is not JSON.
    }
    throw new Error(message);
  }

  return (await response.json()) as T;
}

export function listGroups(): Promise<Group[]> {
  return requestJson<Group[]>('/api/groups');
}

export function getGroup(id: string): Promise<Group> {
  return requestJson<Group>(`/api/groups/${encodeURIComponent(id)}`);
}

export function createGroup(name: string): Promise<Group> {
  return requestJson<Group>('/api/groups', {
    method: 'POST',
    body: JSON.stringify({ name }),
  });
}

export function updateGroup(id: string, name: string): Promise<Group> {
  return requestJson<Group>(`/api/groups/${encodeURIComponent(id)}`, {
    method: 'PUT',
    body: JSON.stringify({ name }),
  });
}

export function deleteGroup(id: string): Promise<{ message: string }> {
  return requestJson<{ message: string }>(
    `/api/groups/${encodeURIComponent(id)}`,
    {
      method: 'DELETE',
    },
  );
}
