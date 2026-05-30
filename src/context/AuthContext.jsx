import { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from './supabase';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const mapProfile = (authUser, profile) => ({
    id: authUser.id,
    email: authUser.email,
    name: profile?.name || authUser.email?.split('@')[0] || '',
    avatar: profile?.avatar || `https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150`,
    bio: profile?.bio || '',
    xp: profile?.xp || 0,
    streak: profile?.streak || 0,
    lastLoginDate: profile?.last_login_date || null,
    joinedAt: profile?.created_at || authUser.created_at,
  });

  const fetchProfile = async (authUser) => {
    const { data } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', authUser.id)
      .maybeSingle();
    return data;
  };

  const updateStreak = async (profile) => {
    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
    let streak = profile?.streak || 0;

    if (profile?.last_login_date === yesterday) {
      streak += 1;
    } else if (profile?.last_login_date !== today) {
      streak = 1;
    }

    await supabase
      .from('profiles')
      .update({ last_login_date: today, streak, updated_at: new Date().toISOString() })
      .eq('id', profile.id);

    return streak;
  };

  useEffect(() => {
    const initAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        const profile = await fetchProfile(session.user);
        const streak = await updateStreak(profile || { id: session.user.id, streak: 0, last_login_date: null });
        const mapped = mapProfile(session.user, profile);
        mapped.streak = streak;
        setUser(mapped);
      }
      setLoading(false);
    };

    initAuth();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === 'SIGNED_IN' && session?.user) {
        const profile = await fetchProfile(session.user);
        const streak = await updateStreak(profile || { id: session.user.id, streak: 0, last_login_date: null });
        const mapped = mapProfile(session.user, profile);
        mapped.streak = streak;
        setUser(mapped);
      } else if (event === 'SIGNED_OUT') {
        setUser(null);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const register = async (name, email, password) => {
    const { data, error } = await supabase.auth.signUp({ email, password });
    if (error) return { success: false, error: error.message };

    if (data.user) {
      const avatar = `https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150`;
      const today = new Date().toISOString().split('T')[0];
      await supabase.from('profiles').upsert({
        id: data.user.id,
        name,
        email,
        avatar,
        bio: '',
        xp: 0,
        streak: 1,
        last_login_date: today,
      });
    }

    return { success: true };
  };

  const login = async (email, password) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return { success: false, error: error.message };
    return { success: true };
  };

  const logout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    localStorage.removeItem('lms_progress');
    localStorage.removeItem('lms_bookmarks');
    localStorage.removeItem('lms_enrolled');
    localStorage.removeItem('lms_quiz_results');
    localStorage.removeItem('lms_reviews');
    localStorage.removeItem('lms_certificates');
    localStorage.removeItem('lms_submissions');
  };

  const updateProfile = async (updates) => {
    const updateData = {};
    if (updates.name !== undefined) updateData.name = updates.name;
    if (updates.bio !== undefined) updateData.bio = updates.bio;
    updateData.updated_at = new Date().toISOString();

    await supabase.from('profiles').update(updateData).eq('id', user.id);
    setUser((prev) => ({ ...prev, ...updates }));
  };

  const addXP = async (amount) => {
    const newXP = (user.xp || 0) + amount;
    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

    let newStreak = user.streak || 0;
    if (user.lastLoginDate === yesterday) {
      newStreak += 1;
    } else if (user.lastLoginDate !== today) {
      newStreak = 1;
    }

    await supabase.from('profiles').update({
      xp: newXP,
      streak: newStreak,
      last_login_date: today,
      updated_at: new Date().toISOString(),
    }).eq('id', user.id);

    setUser((prev) => ({ ...prev, xp: newXP, streak: newStreak, lastLoginDate: today }));
  };

  return (
    <AuthContext.Provider value={{ user, loading, register, login, logout, updateProfile, addXP }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}

export default AuthContext;
