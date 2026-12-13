export const INDIAN_STATES = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
];

export const INDIAN_UNION_TERRITORIES = [
  'Andaman and Nicobar Islands',
  'Chandigarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi',
  'Jammu and Kashmir',
  'Ladakh',
  'Lakshadweep',
  'Puducherry',
];

const STORAGE_KEYS = {
  APPLICATIONS: 'credvault_applications',
  CERTIFICATES: 'credvault_certificates',
  APP_COUNTER: 'credvault_app_counter',
  CERT_COUNTER: 'credvault_cert_counter',
  ADMIN_SESSION: 'credvault_admin_auth',
};

const INITIAL_APPLICATIONS = [
  {
    id: 'APP-0101',
    name: 'Aarav Sharma',
    phone: '9876543210',
    gender: 'Male',
    city: 'Bengaluru',
    state: 'Karnataka',
    status: 'Pending',
    submittedOn: '2026-12-09',
    certificateId: null,
  },
  {
    id: 'APP-0102',
    name: 'Priya Nair',
    phone: '9845123456',
    gender: 'Female',
    city: 'Kochi',
    state: 'Kerala',
    status: 'Pending',
    submittedOn: '2026-12-10',
    certificateId: null,
  },
  {
    id: 'APP-0103',
    name: 'Rohan Kulkarni',
    phone: '9823456789',
    gender: 'Male',
    city: 'Pune',
    state: 'Maharashtra',
    status: 'Approved',
    submittedOn: '2026-12-04',
    certificateId: 'CERT-0101',
  },
  {
    id: 'APP-0104',
    name: 'Meera Iyer',
    phone: '9765432109',
    gender: 'Female',
    city: 'Chennai',
    state: 'Tamil Nadu',
    status: 'Rejected',
    submittedOn: '2026-12-06',
    certificateId: null,
  },
  {
    id: 'APP-0105',
    name: 'Vikram Singh',
    phone: '9911223344',
    gender: 'Male',
    city: 'Jaipur',
    state: 'Rajasthan',
    status: 'Approved',
    submittedOn: '2026-12-01',
    certificateId: 'CERT-0102',
  },
];

const INITIAL_CERTIFICATES = [
  {
    id: 'CERT-0101',
    applicationId: 'APP-0103',
    name: 'Rohan Kulkarni',
    phone: '9823456789',
    city: 'Pune',
    state: 'Maharashtra',
    issuedOn: '2026-12-05',
    status: 'Valid',
  },
  {
    id: 'CERT-0102',
    applicationId: 'APP-0105',
    name: 'Vikram Singh',
    phone: '9911223344',
    city: 'Jaipur',
    state: 'Rajasthan',
    issuedOn: '2026-12-02',
    status: 'Revoked',
  },
];

function getTodayIsoDate() {
  return new Date().toISOString().split('T')[0];
}

function formatPrefixedId(prefix, num) {
  return `${prefix}-${String(num).padStart(4, '0')}`;
}

export function formatDisplayDate(isoDate) {
  if (!isoDate) return '—';
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function initializeStorage() {
  if (localStorage.getItem(STORAGE_KEYS.APPLICATIONS) === null) {
    localStorage.setItem(
      STORAGE_KEYS.APPLICATIONS,
      JSON.stringify(INITIAL_APPLICATIONS)
    );
  }
  if (localStorage.getItem(STORAGE_KEYS.CERTIFICATES) === null) {
    localStorage.setItem(
      STORAGE_KEYS.CERTIFICATES,
      JSON.stringify(INITIAL_CERTIFICATES)
    );
  }
  if (localStorage.getItem(STORAGE_KEYS.APP_COUNTER) === null) {
    localStorage.setItem(STORAGE_KEYS.APP_COUNTER, '1');
  }
  if (localStorage.getItem(STORAGE_KEYS.CERT_COUNTER) === null) {
    localStorage.setItem(STORAGE_KEYS.CERT_COUNTER, '1');
  }
}

export function getApplications() {
  initializeStorage();
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.APPLICATIONS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function getCertificates() {
  initializeStorage();
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CERTIFICATES);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function getApplicationById(applicationId) {
  const normalized = String(applicationId || '').trim().toUpperCase();
  if (!normalized) return null;
  const apps = getApplications();
  return apps.find((app) => app.id.toUpperCase() === normalized) || null;
}

export function getCertificateById(certificateId) {
  const normalized = String(certificateId || '').trim().toUpperCase();
  if (!normalized) return null;
  const certs = getCertificates();
  return certs.find((cert) => cert.id.toUpperCase() === normalized) || null;
}

function getNextUniqueId(prefix, counterKey, existingRecords) {
  const existingSet = new Set(existingRecords.map((item) => item.id.toUpperCase()));
  let counter = parseInt(localStorage.getItem(counterKey) || '1', 10);
  if (Number.isNaN(counter) || counter < 1) counter = 1;

  let candidate = formatPrefixedId(prefix, counter);
  while (existingSet.has(candidate)) {
    counter += 1;
    candidate = formatPrefixedId(prefix, counter);
  }

  localStorage.setItem(counterKey, String(counter + 1));
  return candidate;
}

export function createApplication({ name, phone, gender, city, state }) {
  initializeStorage();
  const applications = getApplications();
  const id = getNextUniqueId('APP', STORAGE_KEYS.APP_COUNTER, applications);

  const newApplication = {
    id,
    name: name.trim(),
    phone: phone.trim(),
    gender,
    city: city.trim(),
    state,
    status: 'Pending',
    submittedOn: getTodayIsoDate(),
    certificateId: null,
  };

  const updated = [newApplication, ...applications];
  localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(updated));
  return newApplication;
}

export function issueCertificateForApplication(applicationId) {
  initializeStorage();
  const applications = getApplications();
  const certificates = getCertificates();

  const targetIndex = applications.findIndex((app) => app.id === applicationId);
  if (targetIndex === -1) {
    return { success: false, error: 'Application not found.' };
  }

  const targetApp = applications[targetIndex];
  if (targetApp.status !== 'Pending') {
    return {
      success: false,
      error: `Application ${targetApp.id} has already been ${targetApp.status.toLowerCase()}.`,
    };
  }

  const existingCert = certificates.find(
    (cert) => cert.applicationId === targetApp.id
  );
  if (existingCert || targetApp.certificateId) {
    return {
      success: false,
      error: `A certificate already exists for ${targetApp.id}.`,
    };
  }

  const certId = getNextUniqueId('CERT', STORAGE_KEYS.CERT_COUNTER, certificates);
  const newCertificate = {
    id: certId,
    applicationId: targetApp.id,
    name: targetApp.name,
    phone: targetApp.phone,
    city: targetApp.city,
    state: targetApp.state,
    issuedOn: getTodayIsoDate(),
    status: 'Valid',
  };

  const updatedApplications = applications.map((app, idx) =>
    idx === targetIndex
      ? { ...app, status: 'Approved', certificateId: certId }
      : app
  );
  const updatedCertificates = [newCertificate, ...certificates];

  localStorage.setItem(
    STORAGE_KEYS.APPLICATIONS,
    JSON.stringify(updatedApplications)
  );
  localStorage.setItem(
    STORAGE_KEYS.CERTIFICATES,
    JSON.stringify(updatedCertificates)
  );

  return {
    success: true,
    certificate: newCertificate,
    applications: updatedApplications,
    certificates: updatedCertificates,
  };
}

export function rejectApplication(applicationId) {
  initializeStorage();
  const applications = getApplications();
  const targetIndex = applications.findIndex((app) => app.id === applicationId);

  if (targetIndex === -1) {
    return { success: false, error: 'Application not found.' };
  }

  const targetApp = applications[targetIndex];
  if (targetApp.status !== 'Pending') {
    return {
      success: false,
      error: `Application ${targetApp.id} has already been ${targetApp.status.toLowerCase()}.`,
    };
  }

  const updatedApplications = applications.map((app, idx) =>
    idx === targetIndex ? { ...app, status: 'Rejected' } : app
  );

  localStorage.setItem(
    STORAGE_KEYS.APPLICATIONS,
    JSON.stringify(updatedApplications)
  );

  return {
    success: true,
    applications: updatedApplications,
  };
}

export function revokeCertificate(certificateId) {
  initializeStorage();
  const certificates = getCertificates();
  const targetIndex = certificates.findIndex((cert) => cert.id === certificateId);

  if (targetIndex === -1) {
    return { success: false, error: 'Certificate not found.' };
  }

  const targetCert = certificates[targetIndex];
  if (targetCert.status === 'Revoked') {
    return {
      success: false,
      error: `Certificate ${targetCert.id} is already revoked.`,
    };
  }

  const updatedCertificates = certificates.map((cert, idx) =>
    idx === targetIndex ? { ...cert, status: 'Revoked' } : cert
  );

  localStorage.setItem(
    STORAGE_KEYS.CERTIFICATES,
    JSON.stringify(updatedCertificates)
  );

  return {
    success: true,
    certificates: updatedCertificates,
  };
}

export function loginAdmin(username, password) {
  const isValid = username.trim() === 'admin' && password === 'admin';
  if (isValid) {
    sessionStorage.setItem(STORAGE_KEYS.ADMIN_SESSION, 'true');
  }
  return isValid;
}

export function isAdminAuthenticated() {
  return sessionStorage.getItem(STORAGE_KEYS.ADMIN_SESSION) === 'true';
}

export function logoutAdmin() {
  sessionStorage.removeItem(STORAGE_KEYS.ADMIN_SESSION);
}
