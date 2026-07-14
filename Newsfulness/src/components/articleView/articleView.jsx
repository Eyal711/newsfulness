import {
  Box,
  Typography,
  IconButton,
  Chip,
  Stack,
  Button,
} from "@mui/material";
import { useLazyQuery, useMutation } from "@apollo/client";
import CloseIcon from "@mui/icons-material/Close";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import CommentSection from "../commentSection/commentSection";
import { UPDATE_USER_INTERESTS } from "../../hasura/mutations/user_interests";
import { LIKE_MUTATION, UNLIKE_MUTATION } from "../../hasura/mutations/likes";
import { useEffect, useState } from "react";
import { LIKE_QUERY } from "../../hasura/queries/likes";

const ArticleView = ({
  article,
  setCurrentArticle,
  userDetails,
  userInterests,
}) => {
  const [updateInterests] = useMutation(UPDATE_USER_INTERESTS);
  const [likeArticle] = useMutation(LIKE_MUTATION);
  const [unlikeArticle] = useMutation(UNLIKE_MUTATION);
  const [liked, setLiked] = useState(false);

  const [fetchLike, { data: likeData }] = useLazyQuery(LIKE_QUERY);

  useEffect(() => {
    if (userDetails) {
      fetchLike({
        variables: {
          article_id: article.id,
          user_id: userDetails.id,
        },
      });
    }
  }, [userDetails, article.id, fetchLike]);

  useEffect(() => {
    if (likeData && likeData.likes.length > 0) {
      setLiked(true);
    } else {
      setLiked(false);
    }
  }, [likeData]);

  const handleArticleLike = () => {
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
  };

  const handleArticleUnlike = () => {
    if (userDetails && userInterests) {
      const existingInterestsMap = {};
      userInterests.user_interests.forEach(({ category, percent }) => {
        existingInterestsMap[category] = percent;
      });

      article.article_categories.forEach(({ category, percent }) => {
        if (existingInterestsMap[category] != null) {
          existingInterestsMap[category] -= percent;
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
  };

  const handleLikeToggle = async () => {
    if (!userDetails) return;
    if (!liked) {
      handleArticleLike();
      await likeArticle({
        variables: { article_id: article.id, user_id: userDetails.id },
      });
    } else {
      handleArticleUnlike();
      await unlikeArticle({
        variables: { article_id: article.id, user_id: userDetails.id },
      });
    }

    fetchLike({
      variables: { article_id: article.id, user_id: userDetails.id },
      fetchPolicy: "network-only",
    });
  };

  return (
    <Box
      sx={{
        backgroundColor: "white",
        overflowY: "auto",
        width: "61%",
        height: "100%",
        p: 4,
        position: "relative",
      }}
    >
      <IconButton
        sx={{ position: "absolute", right: 16, top: 16 }}
        onClick={() => setCurrentArticle(null)}
      >
        <CloseIcon />
      </IconButton>

      {userDetails && (
        <Stack
          direction="row"
          spacing={1}
          sx={{ position: "absolute", right: 70, top: 16 }}
        >
          <Button
            variant="contained"
            color={liked ? "error" : "secondary"}
            startIcon={liked ? <FavoriteIcon /> : <FavoriteBorderIcon />}
            onClick={handleLikeToggle}
          >
            {liked ? "Liked" : "Like"}
          </Button>
        </Stack>
      )}

      <Typography variant="h4" gutterBottom sx={{ mt: 6 }}>
        {article.title}
      </Typography>

      <Typography variant="caption" color="text.secondary" gutterBottom>
        {article.source} • {new Date(article.published_at).toLocaleString()}
      </Typography>

      {article.article_categories?.length > 0 && (
        <Stack direction="row" spacing={1} sx={{ mt: 2, flexWrap: "wrap" }}>
          {article.article_categories.map(({ category }, index) => (
            <Chip
              key={index}
              label={category}
              variant="outlined"
              color="primary"
            />
          ))}
        </Stack>
      )}

      {article.image_url && (
        <Box
          component="img"
          src={article.image_url}
          alt={article.title}
          sx={{ width: "100%", maxHeight: 400, objectFit: "cover", mt: 2 }}
        />
      )}

      <Typography variant="body1" sx={{ mt: 3 }}>
        {article.content}
      </Typography>

      <CommentSection article_id={article.id} userDetails={userDetails} />
    </Box>
  );
};

export default ArticleView;
