import React from "react";
import { Avatar, Typography, Box } from "@mui/material";
import { stringAvatar } from "../../utils/toolbar";

const classes = {
  comment: {
    display: "flex",
    gap: 2,
    padding: (theme) => theme.spacing(2),
    borderBottom: (theme) => `1px solid ${theme.palette.divider}`,
    alignItems: "flex-start",
  },
  header: {
    display: "flex",
    flexDirection: "column",
    gap: 0.5,
    marginBottom: 1,
  },
  author: {
    fontWeight: "bold",
  },
  timestamp: {
    fontSize: "0.8rem",
    color: "text.secondary",
  },
  text: {
    marginTop: 0,
    wordBreak: "break-word",
  },
};

const ArticleComment = ({ author, text, timestamp }) => {
  const formattedTimestamp = new Date(timestamp).toLocaleString();

  return (
    <Box sx={classes.comment}>
      <Avatar {...stringAvatar(author)} />
      <Box sx={{ flexGrow: 1 }}>
        <Box sx={classes.header}>
          <Typography variant="subtitle1" sx={classes.author}>
            {author}
          </Typography>
          <Typography variant="caption" sx={classes.timestamp}>
            {formattedTimestamp}
          </Typography>
        </Box>
        <Typography variant="body2" sx={classes.text}>
          {text}
        </Typography>
      </Box>
    </Box>
  );
};

export default ArticleComment;
