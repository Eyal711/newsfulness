import { useMutation } from "@apollo/client";
import {
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  Typography,
  Box,
} from "@mui/material";
import { UPDATE_USER_INTERESTS } from "../../hasura/mutations/user_interests";
import React from "react";

const classes = {
  card: {
    maxWidth: 300,
    marginBottom: 5,
  },
  media: {
    height: 200,
  },
  title: {
    marginBottom: 1,
  },
  content: {
    marginBottom: 1,
  },
  footer: {
    display: "flex",
    justifyContent: "space-between",
    flexWrap: "wrap",
  },
};

const ArticleDisplay = ({
  article,
  setCurrentArticle,
  userDetails,
  userInterests,
}) => {
  const [updateInterests] = useMutation(UPDATE_USER_INTERESTS);

  const handleArticleClick = () => {
    if (userDetails && userInterests) {
      const existingInterestsMap = {};
      userInterests.user_interests.forEach(({ category, percent }) => {
        existingInterestsMap[category] = percent;
      });

      article.article_categories.forEach(({ category, percent }) => {
        if (existingInterestsMap[category] != null) {
          existingInterestsMap[category] += percent;
        } else {
          existingInterestsMap[category] = percent;
        }
      });

      const mergedInterests = Object.entries(existingInterestsMap).map(
        ([category, percent]) => ({
          user_id: userDetails.id,
          category,
          percent,
        })
      );

      updateInterests({ variables: { interests: mergedInterests } });
    }
    setCurrentArticle(article);
  };

  return (
    <Card sx={classes.card}>
      <CardActionArea
        onClick={handleArticleClick}
        target="_blank"
        rel="noopener"
      >
        {article.image_url && (
          <CardMedia
            component="img"
            image={article.image_url}
            alt={article.title}
            sx={classes.media}
          />
        )}
        <CardContent>
          <Typography
            variant="h6"
            component="div"
            gutterBottom
            noWrap
            sx={classes.title}
          >
            {article.title}
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            noWrap
            sx={classes.content}
          >
            {article.content}
          </Typography>
          <Box sx={classes.footer}>
            <Typography variant="caption" color="text.secondary">
              {article.source}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {new Date(article.published_at).toLocaleString()}
            </Typography>
          </Box>
        </CardContent>
      </CardActionArea>
    </Card>
  );
};

export default ArticleDisplay;
