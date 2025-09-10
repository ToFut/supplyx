import { User, Message } from '../types';
import { mapApiUserToUser } from '../utils/userMapper';

export class ChatService {
  private participants: User[] = [];

  addParticipant(apiUser: any) {
    if (apiUser && apiUser.id && apiUser.email) {
      const user = mapApiUserToUser({
        id: apiUser.id,
        first_name: apiUser.first_name || '',
        last_name: apiUser.last_name || '',
        email: apiUser.email,
        role: apiUser.role || 'third_party',
        is_active: apiUser.is_active !== false,
        two_fa_enabled: apiUser.two_fa_enabled || false,
        created_at: apiUser.created_at || new Date().toISOString(),
        updated_at: apiUser.updated_at || new Date().toISOString()
      });
      
      if (!this.participants.some(p => p.id === user.id)) {
        this.participants.push(user);
      }
    }
  }

  addContact(contact: any) {
    if (contact && contact.id && contact.email) {
      const user = mapApiUserToUser({
        id: `contact_${contact.id}`,
        first_name: contact.first_name || '',
        last_name: contact.last_name || '',
        email: contact.email,
        role: 'client',
        is_active: true,
        created_at: contact.created_at || new Date().toISOString(),
        updated_at: contact.updated_at || new Date().toISOString()
      });

      if (!this.participants.some(p => p.id === user.id)) {
        this.participants.push(user);
      }
    }
  }

  addCoordinator(coordinator: any) {
    if (coordinator && coordinator.id && coordinator.email) {
      const user = mapApiUserToUser({
        id: coordinator.id,
        first_name: coordinator.first_name || '',
        last_name: coordinator.last_name || '',
        email: coordinator.email,
        role: 'coordinator',
        is_active: true,
        created_at: coordinator.created_at || new Date().toISOString(),
        updated_at: coordinator.updated_at || new Date().toISOString()
      });

      if (!this.participants.some(p => p.id === user.id)) {
        this.participants.push(user);
      }
    }
  }

  getParticipants(): User[] {
    return this.participants;
  }
}


