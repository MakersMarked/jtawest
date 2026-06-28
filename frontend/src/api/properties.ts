import type { Property, NewProperty, ApiResponse } from '../types/property';

// In dev, Vite proxies /api → localhost:3000 (see vite.config.ts)
// In production, set this to your Render backend URL
const API_BASE = import.meta.env.VITE_API_URL ?? '/api';

export async function fetchProperties(): Promise<Property[]> {
  const res = await fetch(`${API_BASE}/properties`);
  const json: ApiResponse<Property[]> = await res.json();
  if (!json.success || !json.data) throw new Error(json.message ?? 'Failed to fetch properties');
  return json.data;
}

export async function addProperty(
  fields: NewProperty,
  adminPassword: string
): Promise<Property> {
  // Use FormData so we can include the image file alongside text fields
  const formData = new FormData();
  formData.append('adminPassword', adminPassword);
  formData.append('addr', fields.addr);
  formData.append('city', fields.city);
  formData.append('ask', fields.ask);
  formData.append('arv', fields.arv);
  formData.append('repair', fields.repair);
  formData.append('equity', fields.equity);
  formData.append('meta', fields.meta);
  formData.append('badge', fields.badge);
  formData.append('notes', fields.notes);
  if (fields.imageFile) {
    formData.append('image', fields.imageFile);
  }

  const res = await fetch(`${API_BASE}/properties`, {
    method: 'POST',
    // Do NOT set Content-Type — browser sets it automatically with the correct boundary for multipart
    body: formData,
  });
  const json: ApiResponse<Property> = await res.json();
  if (!json.success || !json.data) throw new Error(json.message ?? 'Failed to add property');
  return json.data;
}

export async function deleteProperty(
  id: string,
  adminPassword: string
): Promise<void> {
  const res = await fetch(`${API_BASE}/properties/${id}`, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ adminPassword }),
  });
  const json: ApiResponse<null> = await res.json();
  if (!json.success) throw new Error(json.message ?? 'Failed to delete property');
}
