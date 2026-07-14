import { useSubscription } from "@apollo/client";
import { Grid, CircularProgress, Typography } from "@mui/material";
import { GET_ARTICLES } from "../../hasura/subscriptions/articles";
import ArticleDisplay from "../articleDisplay/articleDisplay";
import { useState, useEffect } from "react";

const calculateArticlePriority = (article, userInterests) => {
  let priorityScore = 0;
  for (const articleCategory of article.article_categories) {
    const matchingInterest = userInterests?.find(
      (interest) => interest.category === articleCategory.category
    );
    if (matchingInterest) {
      priorityScore += matchingInterest.percent;
    }
  }
  return priorityScore;
};

const sortArticles = (articles, userDetails, userInterests) => {
  if (articles && userDetails && userInterests?.user_interests) {
    return [...articles].sort((articleA, articleB) => {
      const priorityA = calculateArticlePriority(
        articleA,
        userInterests.user_interests
      );
      const priorityB = calculateArticlePriority(
        articleB,
        userInterests.user_interests
      );

      if (priorityA > priorityB) {
        return -1;
      }
      if (priorityA < priorityB) {
        return 1;
      }
      return 0;
    });
  }
  return articles || [];
};

const ArticleList = ({
  setCurrentArticle,
  userDetails,
  userInterests,
  userInterestsLoading,
}) => {
  const [articleList, setArticleList] = useState([]);

  const { data, loading, error } = useSubscription(GET_ARTICLES);

  useEffect(() => {
    if (data?.articles) {
      const processedArticles = sortArticles(
        data.articles,
        userDetails,
        userInterests
      );
      setArticleList(processedArticles);
    }
  }, [data, userInterests, userDetails]);

  if (loading || userInterestsLoading) return <CircularProgress />;
  if (error) return <Typography color="error">Error: {error}</Typography>;

  return (
    <Grid
      container
      spacing={3}
      justifyContent="center"
      alignItems="center"
      sx={{ maxWidth: "60%", marginTop: "2rem" }}
    >
      {articleList.map((article) => (
        <Grid item xs={12} sm={6} md={4} key={article.id}>
          <ArticleDisplay
            article={article}
            setCurrentArticle={setCurrentArticle}
            userDetails={userDetails}
            userInterests={userInterests}
          />
        </Grid>
      ))}
    </Grid>
  );
};

export default ArticleList;
