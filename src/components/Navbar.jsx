import { useEffect, useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import {
  AppBar,
  Box,
  Button,
  Drawer,
  IconButton,
  Stack,
  Toolbar,
  Typography,
} from "@mui/material";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";

const LEFT_LINKS = [
  { name: "About", href: "/about", to: "/about" },
  { name: "Projects", href: "/#portfolio" },
];

const RIGHT_LINKS = [{ name: "Contact", href: "/#contact" }];

const ALL_LINKS = [...LEFT_LINKS, ...RIGHT_LINKS];

const linkProps = (link) =>
  link.to
    ? { component: RouterLink, to: link.to }
    : { component: "a", href: link.href };

const linkSx = {
  position: "relative",
  overflow: "visible",
  minWidth: 0,
  px: 1.5,
  color: "#fffaf2",
  fontSize: "0.875rem",
  fontWeight: 600,
  textTransform: "none",
  transition: "color 0.25s ease",
  "&::after": {
    content: '""',
    position: "absolute",
    bottom: 6,
    left: 12,
    width: 0,
    height: 2,
    bgcolor: "#d8c39c",
    transition: "width 0.25s ease",
  },
  "&:hover": {
    bgcolor: "transparent",
    color: "#d8c39c",
    "&::after": { width: "calc(100% - 24px)" },
  },
};

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          bgcolor: scrolled ? "primary.main" : "transparent",
          transition: "background-color 0.3s ease",
        }}
      >
        <Toolbar
          disableGutters
          sx={{
            position: "relative",
            minHeight: { xs: 64, md: 72 },
            px: { xs: 2, md: 4 },
            py: { xs: 1, md: 1 },
          }}
        >
          {/* Desktop left links */}
          <Stack
            direction="row"
            spacing={0.5}
            sx={{
              marginRight: { xs: 0, md: 10 },
              display: { xs: "none", md: "flex" },
              flex: 2,
              justifyContent: "flex-end",
            }}
          >
            {LEFT_LINKS.map((link) => (
              <Button
                key={link.name}
                {...linkProps(link)}
                disableRipple
                sx={linkSx}
              >
                {link.name}
              </Button>
            ))}
          </Stack>

          {/* Centered logo */}
          <Box
            component={RouterLink}
            to="/"
            aria-label="Kalburgi Developers home"
            sx={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: "translate(-50%, -50%)",
              lineHeight: 0,
              zIndex: 1,
            }}
          >
            <Box
              component="img"
              src="/images/logo.png"
              alt="Kalburgi Developers"
              sx={{
                display: "block",
                width: { xs: 56, md: 96 },
                height: "auto",
              }}
            />
          </Box>

          {/* Desktop right links + CTA */}
          <Stack
            direction="row"
            alignItems="center"
            spacing={0.5}
            sx={{
              marginLeft: { xs: 0, md: 10 },
              display: { xs: "none", md: "flex" },
              flex: 2,
              justifyContent: "flex-start",
            }}
          >
            {RIGHT_LINKS.map((link) => (
              <Button
                key={link.name}
                {...linkProps(link)}
                disableRipple
                sx={linkSx}
              >
                {link.name}
              </Button>
            ))}
            <Button
              component="a"
              href="/#contact"
              variant="contained"
              sx={{
                ml: 1.5,
                px: 2.5,
                py: 0.9,
                borderRadius: 99,
                bgcolor: "#d8c39c",
                color: "primary.main",
                fontSize: "0.8rem",
                fontWeight: 700,
                textTransform: "none",
                boxShadow: "none",
                "&:hover": {
                  bgcolor: "#e6d5b4",
                  boxShadow: "none",
                },
              }}
            >
              Book a visit
            </Button>
          </Stack>

          {/* Mobile menu button  spacer keeps logo visually centered */}
          <IconButton
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            sx={{
              display: { xs: "inline-flex", md: "none" },
              ml: "auto",
              color: "#fffaf2",
            }}
          >
            <MenuRoundedIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={closeMobile}
        PaperProps={{
          sx: {
            width: "min(100%, 320px)",
            bgcolor: "primary.main",
            color: "#fffaf2",
          },
        }}
      >
        <Stack sx={{ height: "100%", p: 3 }}>
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
          >
            <Box
              component="img"
              src="/images/logo.png"
              alt="Kalburgi Developers"
              sx={{ width: 56, height: "auto" }}
            />
            <IconButton
              onClick={closeMobile}
              aria-label="Close menu"
              sx={{ color: "#fffaf2" }}
            >
              <CloseRoundedIcon />
            </IconButton>
          </Stack>

          <Stack component="nav" spacing={0.5} sx={{ mt: 5 }}>
            {ALL_LINKS.map((link) => (
              <Typography
                key={link.name}
                {...linkProps(link)}
                onClick={closeMobile}
                sx={{
                  py: 1.5,
                  color: "#fffaf2",
                  fontSize: "1.15rem",
                  fontWeight: 600,
                  textDecoration: "none",
                  borderBottom: "1px solid rgba(255,255,255,0.12)",
                  "&:hover": { color: "#d8c39c" },
                }}
              >
                {link.name}
              </Typography>
            ))}
          </Stack>

          <Button
            component="a"
            href="/#contact"
            onClick={closeMobile}
            variant="contained"
            sx={{
              mt: "auto",
              py: 1.2,
              borderRadius: 99,
              bgcolor: "#d8c39c",
              color: "primary.main",
              fontWeight: 700,
              textTransform: "none",
              boxShadow: "none",
              "&:hover": { bgcolor: "#e6d5b4" },
            }}
          >
            Book a visit
          </Button>
        </Stack>
      </Drawer>
    </>
  );
};

export default Navbar;
