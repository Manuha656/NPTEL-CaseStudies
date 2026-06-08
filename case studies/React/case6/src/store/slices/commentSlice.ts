export interface Comment {
  id: string;
  fileId: string;
  author: string;
  text: string;
}

export interface CommentSlice {
  comments: Comment[];
  addComment: (comment: Comment) => void;
}

export const createCommentSlice = (set: any) => ({
  comments: [] as Comment[],

  addComment: (comment: Comment) =>
    set((state: CommentSlice) => ({
      comments: [...state.comments, comment],
    })),
});
