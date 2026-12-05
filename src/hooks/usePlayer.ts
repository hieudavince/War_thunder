import { useQuery } from '@tanstack/react-query';
import { MOCK_PLAYER, MOCK_PROGRESSION } from '@/data/mockPlayer';
import { playerService } from '@/services/firebase/playerService';
import { useAuthStore } from '@/store/authStore';

export function usePlayerProfile() {
  const { status, account } = useAuthStore();
  return useQuery({
    queryKey: ['player', account?.uid ?? 'none'],
    enabled: status === 'authenticated' || status === 'offline-preview',
    queryFn: async () => {
      if (status === 'offline-preview') return MOCK_PLAYER;
      const uid = account!.uid;
      let player = await playerService.get(uid);
      if (!player) {
        await playerService.create(uid, account!.email?.split('@')[0] ?? 'Recruit');
        player = await playerService.get(uid);
      }
      return player;
    },
  });
}

export function usePlayerProgression() {
  const { status, account } = useAuthStore();
  return useQuery({
    queryKey: ['progression', account?.uid ?? 'none'],
    enabled: status === 'authenticated' || status === 'offline-preview',
    queryFn: async () => (status === 'offline-preview' ? MOCK_PROGRESSION : playerService.getProgression(account!.uid)),
  });
}
