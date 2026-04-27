'use client';

import { useState, useEffect } from 'react';
import { 
  collection, 
  query, 
  where, 
  getDocs, 
  limit,
  onSnapshot
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Post, posts as staticPosts } from '@/lib/posts';

export function usePost(slug: string) {
  const [post, setPost] = useState<Post | null>(
    staticPosts.find(p => p.slug === slug) || null
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!slug) return;

    const q = query(
      collection(db, 'posts'), 
      where('slug', '==', slug),
      limit(1)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      if (!snapshot.empty) {
        const doc = snapshot.docs[0];
        const data = doc.data();
        setPost({
          id: doc.id,
          ...data,
        } as Post);
      }
      setLoading(false);
    }, (err) => {
      console.error("Error fetching post:", err);
      setError(err);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [slug]);

  return { post, loading, error };
}
