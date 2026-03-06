import { useState, type FormEvent } from 'react';
import type { User, UserRole, UserStatus } from '../types/user';
import { FormField } from './FormField';

interface UserFormValues {
  name: string;
  email: string;
  role: UserRole | '';
  status: UserStatus | '';
}

type UserFormErrors = Partial<Record<keyof UserFormValues, string>>;

interface UserFormProps {
  existingUsers: User[];
  currentUserId?: string;
  initialValues?: {
    name: string;
    email: string;
    role: UserRole;
    status: UserStatus;
  };
  onSubmit: (values: {
    name: string;
    email: string;
    role: UserRole;
    status: UserStatus;
  }) => void;
  submitLabel?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(
  values: UserFormValues,
  existingUsers: User[],
  currentUserId?: string
): UserFormErrors {
  const errors: UserFormErrors = {};

  const normalizedName = values.name.trim();
  const normalizedEmail = values.email.trim().toLowerCase();

  if (!normalizedName) {
    errors.name = 'Name is required';
  } else if (normalizedName.length < 2 || normalizedName.length > 20) {
    errors.name = 'Name must be 2-20 characters';
  }

  if (!normalizedEmail) {
    errors.email = 'Email is required';
  } else if (!EMAIL_PATTERN.test(normalizedEmail)) {
    errors.email = 'Email format is invalid';
  } else {
    const duplicated = existingUsers.some(
      (user) =>
        user.id !== currentUserId &&
        user.email.toLowerCase() === normalizedEmail
    );
    if (duplicated) {
      errors.email = 'Email already exists';
    }
  }

  if (!values.role) {
    errors.role = 'Role is required';
  }

  if (!values.status) {
    errors.status = 'Status is required';
  }

  return errors;
}

export function UserForm({
  existingUsers,
  currentUserId,
  initialValues,
  onSubmit,
  submitLabel = 'Save'
}: UserFormProps) {
  const [values, setValues] = useState<UserFormValues>({
    name: initialValues?.name ?? '',
    email: initialValues?.email ?? '',
    role: initialValues?.role ?? '',
    status: initialValues?.status ?? ''
  });
  const [errors, setErrors] = useState<UserFormErrors>({});

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validateForm(values, existingUsers, currentUserId);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    onSubmit({
      name: values.name.trim(),
      email: values.email.trim(),
      role: values.role as UserRole,
      status: values.status as UserStatus
    });
  };

  return (
    <form className="user-form" onSubmit={handleSubmit} noValidate>
      <FormField id="name" label="Name" error={errors.name}>
        <input
          id="name"
          name="name"
          type="text"
          value={values.name}
          onChange={(event) =>
            setValues((prev) => ({ ...prev, name: event.target.value }))
          }
        />
      </FormField>

      <FormField id="email" label="Email" error={errors.email}>
        <input
          id="email"
          name="email"
          type="email"
          value={values.email}
          onChange={(event) =>
            setValues((prev) => ({ ...prev, email: event.target.value }))
          }
        />
      </FormField>

      <FormField id="role" label="Role" error={errors.role}>
        <select
          id="role"
          name="role"
          value={values.role}
          onChange={(event) =>
            setValues((prev) => ({
              ...prev,
              role: event.target.value as UserRole | ''
            }))
          }
        >
          <option value="">Please select</option>
          <option value="admin">admin</option>
          <option value="editor">editor</option>
          <option value="viewer">viewer</option>
        </select>
      </FormField>

      <FormField id="status" label="Status" error={errors.status}>
        <select
          id="status"
          name="status"
          value={values.status}
          onChange={(event) =>
            setValues((prev) => ({
              ...prev,
              status: event.target.value as UserStatus | ''
            }))
          }
        >
          <option value="">Please select</option>
          <option value="active">active</option>
          <option value="inactive">inactive</option>
        </select>
      </FormField>

      <button type="submit">{submitLabel}</button>
    </form>
  );
}
