import { useQuery } from '@tanstack/react-query';

export type Post = {
  id: number;
  title: string;
};

async function fetchPosts(): Promise<Post[]> {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=10');
  if (!res.ok) throw new Error('Failed to fetch');
  return res.json();
}

export function usePosts() {
  return useQuery({ queryKey: ['posts'], queryFn: fetchPosts });
}

