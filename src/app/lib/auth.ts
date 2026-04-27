export type UserRole = 'admin' | 'student';

export type SessionUser = {
  name: string;
  email: string;
  role: UserRole;
};

export type RegisteredStudent = {
  id: number;
  name: string;
  email: string;
  password?: string;
  courses: number;
  progress: number;
  status: 'active' | 'inactive';
  registeredAt: string;
};

export const ADMIN_CREDENTIALS = {
  name: 'Admin',
  email: 'admin@gmail.com',
  password: 'password123',
} as const;

const STORAGE_KEYS = {
  currentUser: 'currentUser',
  registeredStudents: 'registeredStudents',
} as const;

export const normalizeEmail = (email: string) => email.trim().toLowerCase();

export function loadRegisteredStudents(): RegisteredStudent[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.registeredStudents);
    if (!stored) {
      return [];
    }

    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveRegisteredStudents(students: RegisteredStudent[]) {
  localStorage.setItem(STORAGE_KEYS.registeredStudents, JSON.stringify(students));
}

export function findRegisteredStudentByEmail(email: string) {
  const normalizedEmail = normalizeEmail(email);
  return loadRegisteredStudents().find((student) => normalizeEmail(student.email) === normalizedEmail);
}

export function registerStudent(input: { name: string; email: string; password: string }) {
  const students = loadRegisteredStudents();
  const normalizedEmail = normalizeEmail(input.email);
  const existingIndex = students.findIndex((student) => normalizeEmail(student.email) === normalizedEmail);
  const existingStudent = existingIndex >= 0 ? students[existingIndex] : null;

  if (existingStudent?.password) {
    return {
      ok: false as const,
      reason: 'already_exists' as const,
    };
  }

  const student: RegisteredStudent = existingStudent
    ? {
        ...existingStudent,
        name: input.name,
        email: input.email.trim(),
        password: input.password,
        status: 'active',
      }
    : {
        id: Date.now(),
        name: input.name,
        email: input.email.trim(),
        password: input.password,
        courses: 0,
        progress: 0,
        status: 'active',
        registeredAt: new Date().toISOString(),
      };

  if (existingIndex >= 0) {
    students[existingIndex] = student;
  } else {
    students.unshift(student);
  }

  saveRegisteredStudents(students);

  return {
    ok: true as const,
    reason: existingStudent ? ('legacy_upgraded' as const) : ('created' as const),
    student,
  };
}

export function authenticateAdmin(email: string, password: string) {
  return normalizeEmail(email) === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password;
}

export function authenticateStudent(email: string, password: string) {
  const student = findRegisteredStudentByEmail(email);

  if (!student) {
    return {
      ok: false as const,
      reason: 'not_found' as const,
    };
  }

  if (!student.password) {
    return {
      ok: false as const,
      reason: 'password_missing' as const,
      student,
    };
  }

  if (student.password !== password) {
    return {
      ok: false as const,
      reason: 'wrong_password' as const,
      student,
    };
  }

  return {
    ok: true as const,
    student,
  };
}

export function getCurrentUser(): SessionUser | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.currentUser);
    if (!stored) {
      return null;
    }

    const parsed = JSON.parse(stored) as Partial<SessionUser>;
    if (!parsed || (parsed.role !== 'admin' && parsed.role !== 'student')) {
      return null;
    }

    if (typeof parsed.name !== 'string' || typeof parsed.email !== 'string') {
      return null;
    }

    return parsed as SessionUser;
  } catch {
    return null;
  }
}

export function setCurrentUser(user: SessionUser) {
  localStorage.setItem(STORAGE_KEYS.currentUser, JSON.stringify(user));
}

export function clearCurrentUser() {
  localStorage.removeItem(STORAGE_KEYS.currentUser);
}
