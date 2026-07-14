import { Box } from "@mui/material";

const PageLayout = ({ children }) => {
  return (
    <>
      <Box
        sx={{
          width: "18%",
          height: "100vh",
          backgroundColor: "#BBDEFB",
          position: "fixed",
          top: 0,
          left: 0,
          zIndex: 1,
        }}
      />

      <Box
        sx={{
          width: "18%",
          height: "100vh",
          backgroundColor: "#BBDEFB",
          position: "fixed",
          top: 0,
          right: 0,
          zIndex: 1,
        }}
      />

      <Box
        sx={{
          marginLeft: "18%",
          marginRight: "18%",
          padding: 2,
          position: "relative",
          zIndex: 2,
          overflowX: "hidden",
        }}
      >
        {children}
      </Box>
    </>
  );
};

export default PageLayout;
