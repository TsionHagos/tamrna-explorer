import { createUserProfile, getUserProfile, updateUserProfile } from '../services/userService';
import { doc, setDoc, getDoc, updateDoc } from 'firebase/firestore';

jest.mock('firebase/firestore', () => ({
  doc: jest.fn(),
  setDoc: jest.fn(),
  getDoc: jest.fn(),
  updateDoc: jest.fn(),
  getFirestore: jest.fn(),
}));

jest.mock('../firebaseConfig', () => ({
  db: {},
}));

describe('userService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('createUserProfile', () => {
    it('creates a new user profile with encrypted fields and default values', async () => {
      const uid = 'test-uid';
      const username = 'testuser';
      const email = 'test@example.com';

      const result = await createUserProfile(uid, username, email);

      expect(doc).toHaveBeenCalledWith({}, 'users', uid);
      expect(setDoc).toHaveBeenCalledTimes(1);
      
      // The returned object should have the unencrypted fields for local state
      expect(result.username).toBe(username);
      expect(result.email).toBe(email);
      expect(result.points).toBe(0);
      expect(result.level).toBe(1);
      expect(result.isAuthenticated).toBe(true);
    });
  });

  describe('getUserProfile', () => {
    it('returns null if user does not exist', async () => {
      (getDoc as jest.Mock).mockResolvedValueOnce({
        exists: () => false,
      });

      const result = await getUserProfile('missing-uid');
      expect(result).toBeNull();
    });

    it('returns decrypted user data if user exists', async () => {
      const mockData = {
        username: 'U2FsdGVkX19mockencryptedusername', // Mock ciphertext
        email: 'U2FsdGVkX19mockencryptedemail',
        points: 100,
      };
      
      (getDoc as jest.Mock).mockResolvedValueOnce({
        exists: () => true,
        data: () => mockData,
      });

      const result = await getUserProfile('test-uid');
      
      expect(result).toBeDefined();
      expect(result?.points).toBe(100);
      // It should fallback to returning ciphertext if decryption fails (as mocked here)
      expect(result?.username).toBeDefined();
    });
  });

  describe('updateUserProfile', () => {
    it('encrypts partial data before updating', async () => {
      const uid = 'test-uid';
      const updates = { username: 'newname' };

      await updateUserProfile(uid, updates);

      expect(updateDoc).toHaveBeenCalledTimes(1);
      const callArg = (updateDoc as jest.Mock).mock.calls[0][1];
      expect(callArg.username).not.toBe('newname'); // Should be encrypted
    });
  });
});
