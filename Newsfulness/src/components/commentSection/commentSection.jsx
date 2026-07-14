import React, { useState } from "react";
import { useQuery, useMutation } from "@apollo/client";
import { GET_COMMENTS } from "../../hasura/queries/comments";
import { ADD_COMMENT } from "../../hasura/mutations/comments";
import {
  CircularProgress,
  Typography,
  Box,
  TextField,
  Button,
  Avatar,
} from "@mui/material";
import ArticleComment from "../articleComment/articleComment";
import { stringAvatar } from "../../utils/toolbar";

const classes = {
  commentSection: {
    mt: 3,
  },
  commentList: {
    mt: 2,
  },
  newComment: {
    display: "flex",
    gap: 2,
    mt: 3,
    alignItems: "flex-start",
  },
  textField: {
    flexGrow: 1,
  },
  button: {
    mt: 2,
  },
  loginMessage: {
    mt: 2,
    color: "textSecondary",
  },
};

const CommentSection = ({ article_id, userDetails }) => {
  const { data, loading, error, refetch } = useQuery(GET_COMMENTS, {
    variables: { article_id: article_id },
  });
  const [newCommentText, setNewCommentText] = useState("");
  const [addComment, { loading: addingComment, error: addCommentError }] =
    useMutation(ADD_COMMENT);

  const handleCommentSubmit = async () => {
    if (newCommentText.trim() && userDetails) {
      await addComment({
        variables: {
          article_id: article_id,
          author: userDetails.username,
          content: newCommentText,
        },
      });
      setNewCommentText("");
      refetch();
    }
  };

  if (loading) return <CircularProgress />;
  if (error)
    return <Typography color="error">Error: {error.message}</Typography>;
  if (addCommentError)
    return (
      <Typography color="error">
        Error adding comment: {addCommentError.message}
      </Typography>
    );

  return (
    <Box sx={classes.commentSection}>
      <Typography variant="h6" gutterBottom>
        Comments
      </Typography>

      {userDetails ? (
        <Box sx={classes.newComment}>
          <Avatar {...stringAvatar(userDetails.username)} />
          <TextField
            label="Write a new comment..."
            multiline
            rows={2}
            variant="outlined"
            fullWidth
            value={newCommentText}
            onChange={(e) => setNewCommentText(e.target.value)}
            sx={classes.textField}
          />
          <Button
            variant="contained"
            color="primary"
            onClick={handleCommentSubmit}
            disabled={addingComment || !newCommentText.trim()}
            sx={classes.button}
          >
            {addingComment ? "Posting..." : "Post"}
          </Button>
        </Box>
      ) : (
        <Typography variant="body2" sx={classes.loginMessage}>
          Log in to leave a comment.
        </Typography>
      )}

      <Box sx={classes.commentList}>
        {data?.comments &&
          data.comments.map((comment) => (
            <ArticleComment
              key={comment.id}
              author={comment.author}
              text={comment.content}
              timestamp={comment.timestamp}
            />
          ))}
        {!data?.comments?.length && (
          <Typography variant="subtitle2" color="textSecondary">
            No comments yet. Be the first to leave one!
          </Typography>
        )}
      </Box>
    </Box>
  );
};

export default CommentSection;
