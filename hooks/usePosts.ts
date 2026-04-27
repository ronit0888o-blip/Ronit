'use client';

import { useState, useEffect } from 'react';
import { 
  collection, 
  query, 
  orderBy, 
  onSnapshot, 
  Timestamp 
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Post, posts as staticPosts } from '@/lib/posts';

export function usePosts() {
  const [posts, setPosts] = useState<Post[]>(staticPosts);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const q = query(
      collection(db, 'posts'), 
      orderBy('date', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetchedPosts: Post[] = [];
      snapshot.forEach((doc) => {
        const data = doc.data();
        fetchedPosts.push({
          id: doc.id,
          ...data,
          // Handle potential timestamp or string dates
          date: data.date instanceof Timestamp ? data.date.toDate().toISOString().split('T')[0] : data.date,
        } as Post);
      });

      if (fetchedPosts.length > 0) {
        setPosts(fetchedPosts);
      }
      setLoading(false);
    }, (err) => {
      console.error("Error fetching posts:", err);
      setError(err);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return { posts, loading, error };
}
