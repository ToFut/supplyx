import { User } from '../types';

interface ApiUser {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  role: string;
  is_active?: boolean;
  two_fa_enabled?: boolean;
  created_at?: string;
  updated_at?: string;
}

export const mapApiUserToUser = (apiUser: ApiUser): User => ({
  id: apiUser.id,
  firstName: apiUser.first_name || '',
  lastName: apiUser.last_name || '',
  email: apiUser.email,
  role: apiUser.role
});

export const mapUserToApiUser = (user: User): ApiUser => ({
  id: user.id,
  first_name: user.firstName,
  last_name: user.lastName,
  email: user.email,
  role: user.role
});


