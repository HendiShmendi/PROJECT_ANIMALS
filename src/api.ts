const API_URL = 'http://192.168.0.108:5001/api';
export type Pet = {
  id: number;
  name: string;
  breed: string;
  birth_date: string | null;
  weight: string | number | null;
};

export async function getPets(): Promise<Pet[]> {
  const response = await fetch(`${API_URL}/pets`);

  if (!response.ok) {
    throw new Error('Не удалось загрузить список питомцев');
  }

  return response.json();
}
