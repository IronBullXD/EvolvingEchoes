
'use client';

import React from 'react';
import postsData from '@/lib/posts.json';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const Posts: React.FC = () => {
  const { posts } = postsData;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {Object.entries(posts).map(([postId, post]) => (
        <Card key={postId}>
          <CardHeader>
            <CardTitle>{post.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-500">Author: {post.author}</p>
            <div className="mt-2">
              <p>Views: {post.metrics.views.toLocaleString()}</p>
              <p>Likes: {post.metrics.likes.toLocaleString()}</p>
              <p>Shares: {post.metrics.shares.toLocaleString()}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default Posts;
