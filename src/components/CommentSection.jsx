import { useState, useEffect } from 'react';

const CommentSection = () => {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [name, setName] = useState('');
  const [deletedComment, setDeletedComment] = useState(null);
  const [showUndo, setShowUndo] = useState(false);
  const [deleteTimeout, setDeleteTimeout] = useState(null);

  useEffect(() => {
    const savedComments = localStorage.getItem('tawakkul-comments');
    if (savedComments) {
      setComments(JSON.parse(savedComments));
    }
  }, []);

  const saveComment = () => {
    if (!newComment.trim() || !name.trim()) return;

    const comment = {
      id: Date.now(),
      name,
      text: newComment,
      date: new Date().toLocaleDateString(),
    //   arabicName: 'مسلم',
    };

    const updatedComments = [comment, ...comments];
    setComments(updatedComments);
    localStorage.setItem('tawakkul-comments', JSON.stringify(updatedComments));
    setNewComment('');
    setName('');
  };

  const deleteComment = (commentId) => {
    // Find the comment to be deleted
    const commentToDelete = comments.find(c => c.id === commentId);
    setDeletedComment(commentToDelete);
    
    // Remove the comment from the list
    const updatedComments = comments.filter(c => c.id !== commentId);
    setComments(updatedComments);
    localStorage.setItem('tawakkul-comments', JSON.stringify(updatedComments));
    
    // Show undo option
    setShowUndo(true);
    
    // Clear any existing timeout
    if (deleteTimeout) {
      clearTimeout(deleteTimeout);
    }
    
    // Set timeout to clear the undo option after 5 seconds
    const timeout = setTimeout(() => {
      setShowUndo(false);
      setDeletedComment(null);
    }, 5000);
    
    setDeleteTimeout(timeout);
  };

  const undoDelete = () => {
    if (deletedComment) {
      // Restore the deleted comment
      const updatedComments = [deletedComment, ...comments];
      setComments(updatedComments);
      localStorage.setItem('tawakkul-comments', JSON.stringify(updatedComments));
      
      // Clear undo state
      setShowUndo(false);
      setDeletedComment(null);
      
      // Clear timeout
      if (deleteTimeout) {
        clearTimeout(deleteTimeout);
      }
    }
  };

  const clearAllComments = () => {
    if (window.confirm('Are you sure you want to delete all reflections? هذا الإجراء لا يمكن التراجع عنه')) {
      setComments([]);
      localStorage.removeItem('tawakkul-comments');
      
      // Show notification or feedback
      alert('All reflections have been deleted');
    }
  };

  return (
    <section id="reflect" className="relative py-20 px-6 geometric-pattern">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-arabic text-gold-400 text-center mb-4">
          تأملات
        </h2>
        <p className="text-center text-beige-100/80 mb-12">
          Share your reflections on Tawakkul
        </p>

       {/* Undo Notification */}
        {showUndo && deletedComment && (
          <div className="mb-4 p-4 bg-navy-700/90 backdrop-blur-md border border-gold-500 rounded-lg flex items-center justify-between animate-slide-up">
            <div className="flex items-center gap-3">
              <svg className="w-5 h-5 text-gold-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-beige-100 text-sm">
                Reflection from <span className="text-gold-400">{deletedComment.name}</span> was deleted
              </span>
            </div>
            <button
              onClick={undoDelete}
              className="px-4 py-2 bg-gold-500/20 border border-gold-500 text-gold-400 rounded-lg hover:bg-gold-500/30 transition-all duration-300 text-sm font-medium"
            >
              Undo / تراجع
            </button>
          </div>
        )}
        {/* Comment Input */}
        <div className="bg-navy-800/50 backdrop-blur-sm border border-gold-500/20 rounded-2xl p-6 mb-8">
          <input
            type="text"
            placeholder="Your name (اسمك)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-navy-900/50 border border-gold-500/30 rounded-lg px-4 py-3 mb-4 text-beige-100 placeholder-beige-100/50 focus:border-gold-500 focus:outline-none transition-colors"
          />
          <textarea
            placeholder="Share your experience with Tawakkul... شارك تجربتك مع التوكل"
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            rows="4"
            className="w-full bg-navy-900/50 border border-gold-500/30 rounded-lg px-4 py-3 mb-4 text-beige-100 placeholder-beige-100/50 focus:border-gold-500 focus:outline-none transition-colors"
          />
          <div className="flex flex-wrap gap-3">
            <button
              onClick={saveComment}
              className="px-6 py-3 bg-gold-500/20 border border-gold-500 text-gold-400 rounded-lg hover:bg-gold-500/30 transition-all duration-300"
            >
              Save Reflection / حفظ
            </button>
            
            {comments.length > 0 && (
              <button
                onClick={clearAllComments}
                className="px-6 py-3 bg-red-500/10 border border-red-500/30 text-red-400 rounded-lg hover:bg-red-500/20 transition-all duration-300 text-sm"
              >
                Clear All / مسح الكل
              </button>
            )}
          </div>
        </div>

        {/* Comments Count */}
        {comments.length > 0 && (
          <div className="flex items-center justify-between mb-4">
            <p className="text-beige-100/60 text-sm">
              {comments.length} {comments.length === 1 ? 'Reflection' : 'Reflections'} shared
            </p>
          </div>
        )}

        {/* Comments Display */}
        <div className="space-y-4">
          {comments.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4 opacity-30">📝</div>
              <p className="text-beige-100/40 text-lg">
                No reflections yet. Be the first to share!
              </p>
              <p className="text-beige-100/30 text-sm font-arabic rtl mt-2">
                لا توجد تأملات بعد. كن أول من يشارك!
              </p>
            </div>
          ) : (
            comments.map((comment) => (
              <div
                key={comment.id}
                className="group relative bg-navy-800/30 backdrop-blur-sm border border-gold-500/20 rounded-xl p-6 hover:border-gold-500/40 transition-all duration-300 animate-fade-in"
              >
                {/* Delete button */}
                <button
                  onClick={() => deleteComment(comment.id)}
                  className="absolute top-8 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-2 hover:bg-red-500/10 rounded-full"
                  aria-label="Delete comment"
                >
                  <svg className="w-4 h-4 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>

                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <span className="font-arabic text-gold-400">{comment.arabicName}</span>
                    <span className="text-beige-100">•</span>
                    <span className="text-beige-100/60 text-sm">{comment.name}</span>
                  </div>
                  <span className="text-beige-100/40 text-sm">{comment.date}</span>
                </div>
                <p className="text-beige-100/80 leading-relaxed pr-8">{comment.text}</p>
                

                {/* Decorative quote mark */}
                <div className="absolute bottom-2 left-2 text-4xl text-gold-500/10 font-serif">"</div>
              </div>
            ))
          )}
        </div>

        {/* Footer note */}
        <div className="mt-8 text-center">
          <p className="text-beige-100/30 text-xs">
            Your reflections are saved in your browser's local storage
          </p>
        </div>
      </div>
    </section>
  );
};

export default CommentSection;