
import { useCallback, useEffect, useState } from 'react';
import { getPets } from '../data/PetRepository';
import type { Pet } from '../models/Pet';

export function usePetsViewModel() {
  const [pets, setPets] = useState<Pet[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const refreshPets = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const data = await getPets();
      setPets(data);
    } catch {
      setError('Не удалось загрузить список питомцев.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshPets();
  }, [refreshPets]);

  return {
    pets,
    loading,
    error,
    refreshPets,
  };
}
