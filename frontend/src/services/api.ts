const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

class ApiClient {
  private getAuthHeader(): Record<string, string> {
    if (typeof window === 'undefined') return {};
    const token = localStorage.getItem('hmpsi_token');
    return token ? { Authorization: `Bearer ${token}` } : {};
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${API_BASE_URL}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`;
    const headers = {
      'Content-Type': 'application/json',
      ...this.getAuthHeader(),
      ...options.headers,
    };

    try {
      const response = await fetch(url, { ...options, headers });
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `Request gagal dengan status ${response.status}`);
      }
      return (await response.json()) as T;
    } catch (err: any) {
      console.warn(`API request to ${url} failed: ${err.message}.`);
      throw err;
    }
  }

  // --- Upload File (PRD 27.5 & 27.7) ---
  async uploadFile(file: File): Promise<{ url: string; filename: string }> {
    const url = `${API_BASE_URL}/uploads`;
    const formData = new FormData();
    formData.append('file', file);

    const token = typeof window !== 'undefined' ? localStorage.getItem('hmpsi_token') : null;
    const headers: Record<string, string> = token ? { Authorization: `Bearer ${token}` } : {};

    const response = await fetch(url, {
      method: 'POST',
      headers,
      body: formData,
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.message || 'Gagal mengunggah file.');
    }

    return response.json();
  }

  // --- Auth ---
  async login(email: string, role?: string) {
    return this.request<{ token: string; user: any }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, role }),
    });
  }

  async getMe() {
    return this.request<any>('/auth/me');
  }

  // --- Organization ---
  async getOrganization() {
    return this.request<{ profile: any; socialMedia: any; contact: any }>('/organization');
  }

  async updateOrganization(data: any) {
    return this.request<any>('/organization', {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  // --- Periods (PRD 27.4) ---
  async getPeriods() {
    return this.request<any[]>('/periods');
  }

  async getActivePeriod() {
    return this.request<any>('/periods/active');
  }

  async createPeriod(data: any) {
    return this.request<any>('/periods', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updatePeriod(id: string, data: any) {
    return this.request<any>(`/periods/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async activatePeriod(id: string) {
    return this.request<any>(`/periods/${id}/activate`, {
      method: 'PUT',
    });
  }

  // --- Structure (PRD 27.1 & 27.5) ---
  async getStructure(periodId?: string) {
    const query = periodId ? `?periodId=${periodId}` : '';
    return this.request<any[]>(`/structure${query}`);
  }

  async createStructureMember(data: any) {
    return this.request<any>('/structure', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateStructureMember(id: string, data: any) {
    return this.request<any>(`/structure/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteStructureMember(id: string) {
    return this.request<any>(`/structure/${id}`, {
      method: 'DELETE',
    });
  }

  // --- Programs (PRD 27.6: Tanpa Anggaran) ---
  async getPrograms(query?: { periodId?: string; status?: string; public?: boolean }) {
    const params = new URLSearchParams();
    if (query?.periodId) params.append('periodId', query.periodId);
    if (query?.status) params.append('status', query.status);
    if (query?.public) params.append('public', 'true');
    const qs = params.toString() ? `?${params.toString()}` : '';
    return this.request<any[]>(`/programs${qs}`);
  }

  async createProgram(data: any) {
    return this.request<any>('/programs', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateProgram(id: string, data: any) {
    return this.request<any>(`/programs/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteProgram(id: string) {
    return this.request<any>(`/programs/${id}`, {
      method: 'DELETE',
    });
  }

  // --- Events ---
  async getEvents(query?: { public?: boolean; category?: string; month?: string }) {
    const params = new URLSearchParams();
    if (query?.public) params.append('public', 'true');
    if (query?.category) params.append('category', query.category);
    if (query?.month) params.append('month', query.month);
    const qs = params.toString() ? `?${params.toString()}` : '';
    return this.request<any[]>(`/events${qs}`);
  }

  async createEvent(data: any) {
    return this.request<any>('/events', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateEvent(id: string, data: any) {
    return this.request<any>(`/events/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteEvent(id: string) {
    return this.request<any>(`/events/${id}`, {
      method: 'DELETE',
    });
  }

  // --- Gallery (PRD 27.7: Dapat Diedit) ---
  async getGallery(query?: { periodId?: string; category?: string; album?: string; status?: string }) {
    const params = new URLSearchParams();
    if (query?.periodId) params.append('periodId', query.periodId);
    if (query?.category) params.append('category', query.category);
    if (query?.album) params.append('album', query.album);
    if (query?.status) params.append('status', query.status);
    const qs = params.toString() ? `?${params.toString()}` : '';
    return this.request<any[]>(`/gallery${qs}`);
  }

  async createGalleryItem(data: any) {
    return this.request<any>('/gallery', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateGalleryItem(id: string, data: any) {
    return this.request<any>(`/gallery/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteGalleryItem(id: string) {
    return this.request<any>(`/gallery/${id}`, {
      method: 'DELETE',
    });
  }

  // --- Correspondence ---
  async getIncomingLetters() {
    return this.request<any[]>('/correspondence/incoming');
  }

  async createIncomingLetter(data: any) {
    return this.request<any>('/correspondence/incoming', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateIncomingLetter(id: string, data: any) {
    return this.request<any>(`/correspondence/incoming/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async getOutgoingLetters() {
    return this.request<any[]>('/correspondence/outgoing');
  }

  async generateLetterNumber() {
    return this.request<{ letterNumber: string }>('/correspondence/outgoing/generate-number');
  }

  async createOutgoingLetter(data: any) {
    return this.request<any>('/correspondence/outgoing', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateOutgoingLetter(id: string, data: any) {
    return this.request<any>(`/correspondence/outgoing/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  // --- Attendance (PRD 27.2: Anti-duplikat & Koreksi) ---
  async getAttendanceSessions() {
    return this.request<any[]>('/attendance/sessions');
  }

  async getAttendanceSession(id: string) {
    return this.request<any>(`/attendance/sessions/${id}`);
  }

  async createAttendanceSession(data: any) {
    return this.request<any>('/attendance/sessions', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async toggleAttendanceSession(id: string) {
    return this.request<any>(`/attendance/sessions/${id}/toggle`, {
      method: 'PUT',
    });
  }

  async submitCheckIn(data: { sessionId?: string; qrToken?: string; studentName: string; nim: string; status?: string }) {
    return this.request<any>('/attendance/check-in', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async recordManualAttendance(sessionId: string, data: { studentName: string; nim: string; status: string; notes?: string }) {
    return this.request<any>(`/attendance/sessions/${sessionId}/manual`, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async correctAttendance(recordId: string, data: { status: string; notes?: string; correctionReason: string }) {
    return this.request<any>(`/attendance/records/${recordId}/correct`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  // --- Finance ---
  async getFinanceOverview() {
    return this.request<any>('/finance/overview');
  }

  async getTransactions(query?: { type?: string; category?: string; status?: string }) {
    const params = new URLSearchParams();
    if (query?.type) params.append('type', query.type);
    if (query?.category) params.append('category', query.category);
    if (query?.status) params.append('status', query.status);
    const qs = params.toString() ? `?${params.toString()}` : '';
    return this.request<any[]>(`/finance/transactions${qs}`);
  }

  async createTransaction(data: any) {
    return this.request<any>('/finance/transactions', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async cancelTransaction(id: string, reason: string) {
    return this.request<any>(`/finance/transactions/${id}/cancel`, {
      method: 'PUT',
      body: JSON.stringify({ reason }),
    });
  }

  // --- Meetings ---
  async getMeetings() {
    return this.request<any[]>('/meetings');
  }

  async createMeeting(data: any) {
    return this.request<any>('/meetings', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  // --- Archives ---
  async getArchives(periodId?: string) {
    const query = periodId ? `?periodId=${periodId}` : '';
    return this.request<any[]>(`/archives${query}`);
  }

  async createArchive(data: any) {
    return this.request<any>('/archives', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  // --- Users & Audit ---
  async getUsers() {
    return this.request<any[]>('/users');
  }

  async updateUserRole(id: string, role: string) {
    return this.request<any>(`/users/${id}/role`, {
      method: 'PUT',
      body: JSON.stringify({ role }),
    });
  }

  async toggleUserActive(id: string) {
    return this.request<any>(`/users/${id}/toggle-active`, {
      method: 'PUT',
    });
  }

  async getAuditLogs() {
    return this.request<any[]>('/audit-logs');
  }
}

export const api = new ApiClient();
