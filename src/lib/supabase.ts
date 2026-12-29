import {
  createClient,
  type AuthChangeEvent,
  type Session,
  type SupabaseClient,
  type User,
} from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY ||
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY) as string | undefined;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

interface MockProfile {
  id: string;
  display_name: string | null;
  timezone: string;
  created_at: string;
}

function createMockSupabase(): SupabaseClient {
  console.warn(
    '[AI Studio] VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY not set — using in-memory Supabase stub.'
  );

  let currentSession: Session | null = null;
  const profiles = new Map<string, MockProfile>();
  const listeners = new Set<(event: AuthChangeEvent, session: Session | null) => void>();

  const notify = (event: AuthChangeEvent, session: Session | null) => {
    listeners.forEach((cb) => cb(event, session));
  };

  const buildSession = (email: string): Session => {
    const now = new Date().toISOString();
    const id = `mock-${btoa(email.toLowerCase()).replace(/[^a-zA-Z0-9]/g, '').slice(0, 12)}`;
    const user = {
      id,
      app_metadata: {},
      user_metadata: {},
      aud: 'authenticated',
      created_at: now,
      email,
    } as User;

    if (!profiles.has(id)) {
      profiles.set(id, {
        id,
        display_name: email.split('@')[0] || 'User',
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC',
        created_at: now,
      });
    }

    return {
      access_token: 'mock-access-token',
      refresh_token: 'mock-refresh-token',
      expires_in: 3600,
      token_type: 'bearer',
      user,
    };
  };

  const mock = {
    auth: {
      getSession: async () => ({ data: { session: currentSession }, error: null }),
      onAuthStateChange: (cb: (event: AuthChangeEvent, session: Session | null) => void) => {
        listeners.add(cb);
        return {
          data: {
            subscription: {
              unsubscribe: () => {
                listeners.delete(cb);
              },
            },
          },
        };
      },
      signUp: async ({ email }: { email: string; password: string }) => {
        currentSession = buildSession(email);
        notify('SIGNED_IN', currentSession);
        return { data: { user: currentSession.user, session: currentSession }, error: null };
      },
      signInWithPassword: async ({ email }: { email: string; password: string }) => {
        currentSession = buildSession(email);
        notify('SIGNED_IN', currentSession);
        return { data: { user: currentSession.user, session: currentSession }, error: null };
      },
      signOut: async () => {
        currentSession = null;
        notify('SIGNED_OUT', null);
        return { error: null };
      },
      resetPasswordForEmail: async () => ({ data: {}, error: null }),
      updateUser: async () => ({ data: { user: currentSession?.user ?? null }, error: null }),
    },
    from: (table: string) => ({
      select: () => ({
        eq: (_col: string, val: string) => ({
          maybeSingle: async () => ({
            data: table === 'profiles' ? profiles.get(val) ?? null : null,
            error: null,
          }),
        }),
      }),
      update: (values: Partial<MockProfile>) => ({
        eq: async (_col: string, val: string) => {
          if (table === 'profiles') {
            const existing = profiles.get(val) ?? {
              id: val,
              display_name: null,
              timezone: 'UTC',
              created_at: new Date().toISOString(),
            };
            profiles.set(val, { ...existing, ...values });
          }
          return { data: null, error: null };
        },
      }),
    }),
  };

  return mock as unknown as SupabaseClient;
}

export const supabase: SupabaseClient =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : createMockSupabase();
