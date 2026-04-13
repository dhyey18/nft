import { useState } from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Menu from "@mui/material/Menu";
import Container from "@mui/material/Container";
import MenuItem from "@mui/material/MenuItem";
import { Grid } from "@mui/material";
import { alpha } from "@mui/material/styles";
import { MenuIcon } from "../../assets/icons";
import { topMenuItems } from "../../config/top-menu";
import { FONT_WEIGHT } from "../../theme";
import { paths } from "../../routes/paths";
import { LoginLogoutButton } from "./LoginLogoutButton";
import { ReactComponent as BelvedereLogo } from "../../assets/images/belvedere-logo.svg";

export const AppBarTop = () => {
  const [anchorElNav, setAnchorElNav] = useState(null);

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  return (
    <AppBar
      color="black"
      position="static"
      sx={{
        boxShadow: (theme) =>
          `0 0 99px -15px ${alpha(theme.palette.common.white, 0.26)}`,
      }}
    >
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ height: 95 }}>
          <Grid container columnSpacing={2} alignItems="center">
            <Grid item>
              <a href={paths.home} aria-label="Belvedere Logo">
                <BelvedereLogo />
              </a>
            </Grid>
            <Grid item>
              <Typography
                variant="body1"
                sx={{
                  fontSize: 16,
                  letterSpacing: 2,
                  fontWeight: FONT_WEIGHT.LIGHT,
                  textAlign: "center",
                }}
              >
                THE KISS NFT
              </Typography>
            </Grid>
          </Grid>

          <Box
            sx={{
              flexGrow: 1,
              display: { xs: "flex", lg: "none" },
            }}
          >
            <IconButton
              size="large"
              aria-label="account of current user"
              aria-controls="menu-appbar"
              aria-haspopup="true"
              onClick={handleOpenNavMenu}
              color="inherit"
            >
              <MenuIcon />
            </IconButton>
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
              onClose={handleCloseNavMenu}
              sx={{
                display: { xs: "block", xl: "none" },
              }}
            >
              {topMenuItems.map(({ title, path, external }) =>
                external ? (
                  <MenuItem
                    key={title}
                    href={path}
                    component="a"
                    target="_blank"
                    rel="noreferrer"
                    onClick={handleCloseNavMenu}
                  >
                    <Typography
                      variant="link"
                      textAlign="center"
                      color="common.black"
                    >
                      {title}
                    </Typography>
                  </MenuItem>
                ) : (
                  <MenuItem
                    component="a"
                    href={path}
                    key={title}
                    onClick={handleCloseNavMenu}
                  >
                    <Typography
                      variant="link"
                      textAlign="center"
                      color="common.black"
                      sx={{ whiteSpace: "nowrap" }}
                    >
                      {title}
                    </Typography>
                  </MenuItem>
                )
              )}
              <MenuItem key="logout button">
                <LoginLogoutButton dark />
              </MenuItem>
            </Menu>
          </Box>
          <Box
            sx={{
              flexGrow: 1,
              display: { xs: "none", lg: "flex" },
            }}
          >
            {topMenuItems.map(({ title, path, external }) =>
              external ? (
                <Box
                  key={title}
                  onClick={handleCloseNavMenu}
                  sx={{
                    mx: { xl: 2, lg: 1 },
                    my: 2.5,
                    color: "common.white",
                    textDecoration: "none",
                  }}
                >
                  <a
                    target="_blank"
                    rel="noreferrer"
                    style={{ textDecoration: "none" }}
                    href={path}
                  >
                    <Typography variant="link">{title}</Typography>
                  </a>
                </Box>
              ) : (
                <Box
                  key={title}
                  onClick={handleCloseNavMenu}
                  sx={{
                    mx: 3,
                    my: 2.5,
                    color: "common.white",
                    textDecoration: "none",
                  }}
                >
                  <a href={path} style={{ textDecoration: "none" }}>
                    <Typography variant="link" sx={{ whiteSpace: "nowrap" }}>
                      {title}
                    </Typography>
                  </a>
                </Box>
              )
            )}
          </Box>
          <Box
            sx={{
              flexGrow: 1,
              display: { xs: "none", md: "flex" },
            }}
          >
            <LoginLogoutButton />
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

AppBarTop.propTypes = {};

AppBarTop.defaultProps = {};
