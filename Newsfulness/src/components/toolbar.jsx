import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Menu from "@mui/material/Menu";
import Container from "@mui/material/Container";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import Tooltip from "@mui/material/Tooltip";
import MenuItem from "@mui/material/MenuItem";
import { stringAvatar } from "../utils/toolbar";
import { useState } from "react";

const classes = {
  appbar: {
    backgroundColor: "#42A5F5",
  },
  loginButton: {
    backgroundColor: "#1565C0",
  },
  title: {
    mr: 2,
    display: { xs: "none", md: "flex" },
    fontFamily: "monospace",
    fontWeight: 700,
    letterSpacing: ".3rem",
    color: "inherit",
    textDecoration: "none",
  },
  mobileMenuBox: {
    flexGrow: 1,
    display: { xs: "flex", md: "none" },
  },
  desktopMenuBox: {
    flexGrow: 1,
    display: { xs: "none", md: "flex" },
  },
  navButton: {
    my: 2,
    color: "white",
    display: "block",
  },
  menuText: {
    textAlign: "center",
  },
  avatarButton: {
    p: 0,
  },
  menu: {
    mt: "45px",
  },
  promptBanner: {
    backgroundColor: "#fff3e0",
    color: "#000",
    padding: "8px 16px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
  },
};

const pages = ["News"];

const ToolBar = ({
  userDetails,
  setUserDetails,
  setCurrentArticle,
  openLoginDialog,
}) => {
  const [anchorElNav, setAnchorElNav] = useState(null);
  const [anchorElUser, setAnchorElUser] = useState(null);

  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  return (
    <>
      <AppBar position="fixed" sx={classes.appbar}>
        <Container maxWidth="xl">
          <Toolbar disableGutters>
            <img src="newsfulness.png" alt="Logo" style={{ width: 20 }} />
            <Typography variant="h6" noWrap component="a" sx={classes.title}>
              EWSFULNESS
            </Typography>

            <Box sx={classes.mobileMenuBox}>
              <Menu
                id="menu-appbar"
                anchorEl={anchorElNav}
                anchorOrigin={{
                  vertical: "bottom",
                  horizontal: "left",
                }}
                keepMounted
                transformOrigin={{
                  vertical: "top",
                  horizontal: "left",
                }}
                open={Boolean(anchorElNav)}
                disableScrollLock
                sx={{ display: { xs: "block", md: "none" } }}
              ></Menu>
            </Box>

            <Box sx={classes.desktopMenuBox}>
              {pages.map((page) => (
                <Button
                  key={page}
                  sx={classes.navButton}
                  onClick={() => setCurrentArticle()}
                >
                  {page}
                </Button>
              ))}
            </Box>

            {userDetails ? (
              <Box sx={{ flexGrow: 0 }}>
                <Tooltip title="Open settings">
                  <IconButton
                    onClick={handleOpenUserMenu}
                    sx={classes.avatarButton}
                  >
                    <Avatar {...stringAvatar(userDetails.username)} />
                  </IconButton>
                </Tooltip>
                <Menu
                  sx={classes.menu}
                  anchorEl={anchorElUser}
                  anchorOrigin={{
                    vertical: "top",
                    horizontal: "right",
                  }}
                  keepMounted
                  transformOrigin={{
                    vertical: "top",
                    horizontal: "right",
                  }}
                  open={Boolean(anchorElUser)}
                  onClose={handleCloseUserMenu}
                  disableScrollLock
                >
                  <MenuItem
                    onClick={() => {
                      setUserDetails();
                      handleCloseUserMenu();
                    }}
                  >
                    <Typography sx={classes.menuText}>Logout</Typography>
                  </MenuItem>
                </Menu>
              </Box>
            ) : (
              <Button
                sx={classes.loginButton}
                variant="contained"
                color="white"
                onClick={openLoginDialog}
              >
                Login
              </Button>
            )}
          </Toolbar>
        </Container>
      </AppBar>

      {!userDetails && (
        <Box sx={classes.promptBanner}>
          <Box sx={{ mb: { xs: 1, sm: 0 } }}>
            <Typography variant="body1" sx={{ fontWeight: "bold" }}>
              Get the best out of Newsfulness! 📰✨
            </Typography>
            <Typography variant="body2">
              Log in or create an account to get personalized articles and interact with them
            </Typography>
          </Box>
        </Box>
      )}
    </>
  );
};

export default ToolBar;
