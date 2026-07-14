import { Box, createTheme, CssBaseline, ThemeProvider } from "@mui/material";
import ToolBar from "./components/toolbar";
import { useState } from "react";
import ArticleList from "./components/articleList/articleList";
import PageLayout from "./components/pageLayout";
import ArticleView from "./components/articleView/articleView";
import { useSubscription } from "@apollo/client";
import { GET_USER_INTERESTS } from "./hasura/subscriptions/user_interests";
import LoginDialog from "./components/login/login";

const theme = createTheme({
  palette: {
    background: {
      default: "#E3F2FD",
    },
  },
});

const App = () => {
  const [userDetails, setUserDetails] = useState(null);
  const [loginDialogOpen, setLoginDialogOpen] = useState(false);
  const [currentArticle, setCurrentArticle] = useState(null);
  const openLoginDialog = () => {
    setLoginDialogOpen(true);
  };

  const { data: userInterests, loading: userInterestsLoading } = useSubscription(
    GET_USER_INTERESTS,
    {
      variables: { user_id: userDetails?.id },
    }
  );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <PageLayout>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            minHeight: "100vh",
            width: "100vw",
            overflowX: "hidden",
            paddingTop: "64px",
          }}
        >
          <ToolBar
            userDetails={userDetails}
            setUserDetails={setUserDetails}
            setCurrentArticle={setCurrentArticle}
            openLoginDialog={openLoginDialog}
          />

          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "stretch",
              flexGrow: 1,
            }}
          >
            {currentArticle ? (
              <ArticleView
                article={currentArticle}
                setCurrentArticle={setCurrentArticle}
                userDetails={userDetails}
                userInterests={userInterests}
              />
            ) : (
              <ArticleList
                setCurrentArticle={setCurrentArticle}
                userDetails={userDetails}
                userInterests={userInterests}
                userInterestsLoading={userInterestsLoading}
              />
            )}

            {loginDialogOpen && (
              <LoginDialog
                loginDialogOpen={loginDialogOpen}
                setLoginDialogOpen={setLoginDialogOpen}
                setUserDetails={setUserDetails}
              />
            )}
          </Box>
        </Box>
      </PageLayout>
    </ThemeProvider>
  );
};

export default App;
