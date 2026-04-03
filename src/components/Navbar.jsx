import { useEffect, useRef, useState } from "react";
import {
  AppBar,
  Box,
  Button,
  Stack,
  Toolbar,
  Typography,
  Drawer,
  Fade,
  IconButton,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import gsap from "gsap";

const Navbar = () => {
  const navRef = useRef(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const hamburgerRef = useRef(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  useEffect(() => {
    if (!navRef.current) return;
    gsap.fromTo(
      navRef.current,
      { y: -60 },
      { y: 0, duration: 1, ease: "power3.out" },
    );

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 700);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Animate hamburger icon
  useEffect(() => {
    if (!hamburgerRef.current) return;

    const lines = hamburgerRef.current.querySelectorAll("span");
    if (!lines.length) return;

    if (mobileOpen) {
      gsap.to(lines[0], { rotation: 45, y: 10, duration: 0.3 });
      gsap.to(lines[1], { opacity: 0, duration: 0.3 });
      gsap.to(lines[2], { rotation: -45, y: -10, duration: 0.3 });
    } else {
      gsap.to(lines[0], { rotation: 0, y: 0, duration: 0.3 });
      gsap.to(lines[1], { opacity: 1, duration: 0.3 });
      gsap.to(lines[2], { rotation: 0, y: 0, duration: 0.3 });
    }
  }, [mobileOpen]);

  const links = {
    left: [
      { name: "About Us", href: "#about" },
      { name: "Portfolio", href: "#portfolio" },
    ],
    right: [
      { name: "Documents", href: "#documents" },
      { name: "Contact Us", href: "#contact" },
    ],
  };

  // Desktop Navigation
  const DesktopNav = () => (
    <>
      <Stack
        flex={1}
        direction="row"
        justifyContent="flex-end"
        spacing={2}
        mr={10}
      >
        {links.left.map((link) => (
          <Button
            key={link.name}
            component="a"
            href={link.href}
            sx={{
              color: "background.default",
              fontSize: "14px",
              fontWeight: 500,
              textTransform: "none",
              textDecoration: "none",
              position: "relative",
              transition: "color 0.3s ease",
              "&::after": {
                content: '""',
                position: "absolute",
                bottom: 10,
                left: 0,
                width: 0,
                height: "2px",
                bgcolor: "secondary.main",
                transition: "width 0.3s ease",
              },
              "&:hover": {
                color: "secondary.main",
                bgcolor: "transparent",
                "&::after": {
                  width: "100%",
                },
              },
            }}
          >
            {link.name}
          </Button>
        ))}
      </Stack>
      <Box>
        <Box component="img" src="/images/logo.png" alt="Logo" width={70} />
      </Box>
      <Stack
        flex={1}
        direction="row"
        justifyContent="flex-start"
        spacing={2}
        ml={10}
        alignItems="center"
      >
        {links.right.map((link) => (
          <Button
            key={link.name}
            component="a"
            href={link.href}
            sx={{
              color: "background.default",
              fontSize: "14px",
              fontWeight: 500,
              textTransform: "none",
              textDecoration: "none",
              position: "relative",
              transition: "color 0.3s ease",
              "&::after": {
                content: '""',
                position: "absolute",
                bottom: 1,
                left: 0,
                width: 0,
                height: "2px",
                bgcolor: "secondary.main",
                transition: "width 0.3s ease",
              },
              "&:hover": {
                color: "secondary.main",
                bgcolor: "transparent",
                "&::after": {
                  width: "100%",
                },
              },
            }}
          >
            {link.name}
          </Button>
        ))}
        <Button
          sx={{
            ml: 2,
            px: 3,
            py: 1,
            bgcolor: "secondary.main",
            color: "background.default",
            fontWeight: 600,
            fontSize: "13px",
            borderRadius: 10,
            textTransform: "uppercase",
            letterSpacing: "1px",
            transition: "all 0.3s ease",
            border: "2px solid secondary.main",
            position: "relative",
            overflow: "hidden",
            "&::before": {
              content: '""',
              position: "absolute",
              top: 0,
              left: "-100%",
              width: "100%",
              height: "100%",
              bgcolor: "primary.main",
              zIndex: -1,
              transition: "left 0.3s ease",
            },
            "&:hover": {
              bgcolor: "primary.main",
              color: "background.default",
              borderColor: "primary.main",
              transform: "translateY(0px)",
              boxShadow: "0 8px 20px rgba(31, 79, 63, 0.3)",
              "&::before": {
                left: 0,
              },
            },
          }}
        >
          Book a Visit
        </Button>
      </Stack>
    </>
  );

  // Animated Hamburger Icon
  const HamburgerIcon = () => (
    <Box
      ref={hamburgerRef}
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: "6px",
        cursor: "pointer",
      }}
    >
      <span
        style={{
          width: "24px",
          height: "2.5px",
          backgroundColor: isScrolled ? "white" : "#1f4f3f",
          borderRadius: "2px",
          transformOrigin: "center",
          transition: "background-color 0.3s ease",
        }}
      />
      <span
        style={{
          width: "24px",
          height: "2.5px",
          backgroundColor: isScrolled ? "white" : "#1f4f3f",
          borderRadius: "2px",
          transition: "background-color 0.3s ease",
        }}
      />
      <span
        style={{
          width: "24px",
          height: "2.5px",
          backgroundColor: isScrolled ? "white" : "#1f4f3f",
          borderRadius: "2px",
          transformOrigin: "center",
          transition: "background-color 0.3s ease",
        }}
      />
    </Box>
  );

  // Mobile Drawer Navigation
  const MobileNav = () => (
    <Drawer
      anchor="right"
      open={mobileOpen}
      onClose={() => setMobileOpen(false)}
      transitionDuration={{ enter: 420, exit: 280 }}
      ModalProps={{ keepMounted: true }}
      SlideProps={{
        easing: {
          enter: "cubic-bezier(0.22, 1, 0.36, 1)",
          exit: "cubic-bezier(0.4, 0, 1, 1)",
        },
      }}
      sx={{
        "& .MuiDrawer-paper": {
          bgcolor: "primary.main",
          width: "100%",
          maxWidth: "300px",
          backdropFilter: "blur(10px)",
        },
      }}
    >
      <Stack
        sx={{
          p: 3,
          gap: 2,
          mt: 8,
        }}
      >
        {[...links.left, ...links.right].map((link, index) => (
          <Fade
            key={link.name}
            in={mobileOpen}
            timeout={{ enter: 260 + index * 110, exit: 120 }}
          >
            <Typography
              component="a"
              href={link.href}
              onClick={() => setMobileOpen(false)}
              sx={{
                fontSize: "18px",
                fontWeight: 500,
                color: "background.default",
                textDecoration: "none",
                cursor: "pointer",
                transform: mobileOpen ? "translateX(0)" : "translateX(14px)",
                transition: "color 0.3s ease, transform 0.35s ease",
                "&:hover": {
                  color: "secondary.main",
                },
              }}
            >
              {link.name}
            </Typography>
          </Fade>
        ))}
      </Stack>
    </Drawer>
  );

  return (
    <>
      <AppBar
        ref={navRef}
        position="fixed"
        elevation={0}
        sx={{
          transition: "background-color 0.3s ease",
          bgcolor: isScrolled ? "primary.main" : "transparent",
          backdropFilter: "blur(10px)",
        }}
      >
        <Toolbar
          sx={{
            width: "100%",
            mx: "auto",
            py: 1,
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          {/* Desktop Navigation */}
          <Box sx={{ display: { xs: "none", md: "flex" }, flex: 1 }}>
            <DesktopNav />
          </Box>

          {/* Mobile: Logo centered */}
          <Box
            sx={{
              display: { xs: "block", md: "none" },
              flexGrow: 1,
              textAlign: "center",
            }}
          >
            <Box component="img" src="/images/logo.png" alt="Logo" width={50} />
          </Box>

          {/* Mobile: Hamburger Icon */}
          <Box
            sx={{
              display: { xs: "flex", md: "none" },
              cursor: "pointer",
            }}
            onClick={() => setMobileOpen(true)}
          >
            <HamburgerIcon />
          </Box>
        </Toolbar>
      </AppBar>

      {/* Mobile Navigation Drawer */}
      {isMobile && <MobileNav />}
    </>
  );
};

export default Navbar;
