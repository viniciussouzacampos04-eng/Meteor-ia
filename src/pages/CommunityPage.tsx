import React, { useState } from 'react';
import { useApp } from '../contexts/AppContext';
import { CommunityPost } from '../types';
import { generateId } from '../utils/offlineStorage';

const CommunityPage: React.FC = () => {
  const { communityPosts, addCommunityPost, toggleLike, addComment } = useApp();
  const [showNewPost, setShowNewPost] = useState(false);
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostPlant, setNewPostPlant] = useState('');
  const [commentingId, setCommentingId] = useState<string | null>(null);
  const [commentText, setCommentText] = useState('');
  const [authorName, setAuthorName] = useState('');

  const handleCreatePost = () => {
    if (!newPostContent.trim()) return;
    const post: CommunityPost = {
      id: generateId(),
      author: authorName || 'Usuário Anônimo',
      avatar: '🌱',
      content: newPostContent,
      plantName: newPostPlant || undefined,
      likes: 0,
      comments: [],
      createdAt: new Date().toISOString(),
      liked: false,
    };
    addCommunityPost(post);
    setShowNewPost(false);
    setNewPostContent('');
    setNewPostPlant('');
  };

  const handleAddComment = (postId: string) => {
    if (!commentText.trim()) return;
    addComment(postId, authorName || 'Usuário Anônimo', commentText);
    setCommentText('');
    setCommentingId(null);
  };

  const formatTime = (iso: string) => {
    const date = new Date(iso);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    if (hours < 1) return 'Agora mesmo';
    if (hours < 24) return `${hours}h atrás`;
    if (days < 7) return `${days}d atrás`;
    return date.toLocaleDateString('pt-BR');
  };

  return (
    <div className="page-container space-y-6">
      <h2 className="section-title flex items-center gap-2">
        <span>👥</span> Comunidade
      </h2>

      <p className="text-sm text-slate-400">
        Compartilhe experiências, dicas e descobertas com outros amantes de plantas!
      </p>

      {/* New Post */}
      <button
        onClick={() => setShowNewPost(!showNewPost)}
        className="w-full glass rounded-2xl p-4 text-center card-hover"
      >
        <span className="text-emerald-400 font-bold text-sm">
          {showNewPost ? '✕ Cancelar' : '+ Compartilhar algo'}
        </span>
      </button>

      {showNewPost && (
        <div className="glass rounded-2xl p-4 space-y-3 animate-slide-up">
          <input
            type="text"
            placeholder="Seu nome"
            value={authorName}
            onChange={e => setAuthorName(e.target.value)}
            className="input-field"
          />
          <textarea
            placeholder="Compartilhe uma dica, experiência ou pergunta sobre plantas..."
            value={newPostContent}
            onChange={e => setNewPostContent(e.target.value)}
            className="input-field h-24 resize-none"
          />
          <input
            type="text"
            placeholder="Nome da planta (opcional)"
            value={newPostPlant}
            onChange={e => setNewPostPlant(e.target.value)}
            className="input-field"
          />
          <button
            onClick={handleCreatePost}
            disabled={!newPostContent.trim()}
            className="btn-primary w-full disabled:opacity-50"
          >
            Publicar
          </button>
        </div>
      )}

      {/* Posts Feed */}
      <div className="space-y-4">
        {communityPosts.map(post => (
          <div key={post.id} className="glass rounded-2xl overflow-hidden">
            <div className="p-4">
              {/* Header */}
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl">{post.avatar}</span>
                <div className="flex-1">
                  <p className="font-bold text-sm">{post.author}</p>
                  <p className="text-[10px] text-slate-500">{formatTime(post.createdAt)}</p>
                </div>
                {post.plantName && (
                  <span className="badge bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px]">
                    🌿 {post.plantName}
                  </span>
                )}
              </div>

              {/* Content */}
              <p className="text-sm text-slate-300 leading-relaxed mb-3">{post.content}</p>

              {/* Actions */}
              <div className="flex items-center gap-4">
                <button
                  onClick={() => toggleLike(post.id)}
                  className={`flex items-center gap-1.5 text-sm transition-colors ${
                    post.liked ? 'text-red-400' : 'text-slate-500 hover:text-red-400'
                  }`}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill={post.liked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
                  {post.likes}
                </button>
                <button
                  onClick={() => setCommentingId(commentingId === post.id ? null : post.id)}
                  className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-emerald-400 transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                  {post.comments.length}
                </button>
              </div>
            </div>

            {/* Comments */}
            {(post.comments.length > 0 || commentingId === post.id) && (
              <div className="border-t border-white/5 px-4 py-3 space-y-3 bg-white/[0.02]">
                {post.comments.map(comment => (
                  <div key={comment.id} className="flex gap-2">
                    <span className="text-sm">{comment.avatar}</span>
                    <div>
                      <span className="text-xs font-bold">{comment.author}</span>
                      <span className="text-xs text-slate-500 ml-2">{formatTime(comment.createdAt)}</span>
                      <p className="text-sm text-slate-400">{comment.content}</p>
                    </div>
                  </div>
                ))}

                {commentingId === post.id && (
                  <div className="flex gap-2 animate-fade-in">
                    <input
                      type="text"
                      placeholder="Escreva um comentário..."
                      value={commentText}
                      onChange={e => setCommentText(e.target.value)}
                      className="input-field text-sm flex-1"
                      onKeyDown={e => { if (e.key === 'Enter') handleAddComment(post.id); }}
                    />
                    <button
                      onClick={() => handleAddComment(post.id)}
                      disabled={!commentText.trim()}
                      className="px-4 py-2 rounded-xl plant-gradient text-white text-sm font-bold disabled:opacity-50"
                    >
                      Enviar
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CommunityPage;
