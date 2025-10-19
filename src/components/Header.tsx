"use client";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Container,
  Button,
  Stack,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  IconButton,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { 
  Home as HomeIcon, 
  Menu as MenuIcon, 
  Close as CloseIcon 
} from '@mui/icons-material';
import Link from 'next/link';
import { useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Image from 'next/image';
import logoDefault from '../assets/logo-budhaus.png';
import logoWhite from '../assets/logo-budhaus-white-bg.png';

export default function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === '/';
  const isSkrzydlata = pathname === '/skrzydlata';

  // Don't render header on Skrzydlata page
  if (isSkrzydlata) {
    return null;
  }

  const navigationItems = [
    { label: 'Nieruchomości', href: '/properties' },
    { label: 'Apartamenty Arturówek', href: '/skrzydlata' },
    { label: 'O inwestycji', href: '/#o-inwestycji' },
    { label: 'Lokalizacja', href: '/#lokalizacja' },
    { label: 'Dostępne domy', href: '/#dostepne-domy' },
    { label: 'Kontakt', href: '/#kontakt' }
  ];

  const handleNavigation = (href: string) => {
    if (href.startsWith('/#')) {
      // Handle anchor links
      const sectionId = href.substring(2); // Remove '/#'
      
      if (isHome) {
        // If already on home page, just scroll to section
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        // If on different page, navigate to home and then scroll
        router.push('/');
        // Wait for navigation to complete, then scroll
        setTimeout(() => {
          const element = document.getElementById(sectionId);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
      }
    } else {
      // Handle regular page links
      router.push(href);
    }
  };

  const toggleDrawer = (open: boolean) => () => {
    setDrawerOpen(open);
  };

  const DrawerContent = () => (
    <Box
      sx={{ 
        width: '100%',
        height: '50vh',
        bgcolor: 'background.paper',
        display: 'flex',
        flexDirection: 'column',
        borderRadius: '16px 16px 0 0 !important',
      }}
    >
      {/* Drawer Header */}
      <Box sx={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        p: 2,
        borderBottom: '1px solid #e0e0e0'
      }}>
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          Menu
        </Typography>
        <IconButton onClick={toggleDrawer(false)}>
          <CloseIcon />
        </IconButton>
      </Box>

      {/* Navigation Links */}
      <List sx={{ flexGrow: 1, pt: 2 }}>
        {navigationItems.map((item) => (
          <ListItem key={item.label} disablePadding>
            <ListItemButton
              onClick={() => {
                handleNavigation(item.href);
                setDrawerOpen(false);
              }}
              sx={{ 
                py: 2,
                px: 3,
                '&:hover': {
                  backgroundColor: 'rgba(0,0,0,0.04)'
                }
              }}
            >
              <ListItemText 
                primary={item.label} 
                primaryTypographyProps={{
                  fontSize: '1.1rem',
                  fontWeight: 500
                }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <>
      <AppBar
        position={isHome ? 'absolute' : 'static'}
        elevation={isHome ? 0 : 1}
        sx={{
          top: 0,
          left: 0,
          right: 0,
          backgroundColor: isHome ? 'transparent' : 'white',
          color: isHome ? 'common.white' : 'text.primary',
          borderRadius: 0,
          borderBottom: isHome ? 'none' : '1px solid #e0e0e0'
        }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters>
            {/* Logo linking to home */}
            <Box sx={{ mr: 4, display: 'flex', alignItems: 'center' }}>
              <Link href="/" aria-label="Bud-Haus home">
                <Image
                  src={isHome ?  logoDefault : logoWhite }
                  alt="Bud-Haus"
                  width={isMobile ? 45 : 45}
                  height={44}
                  priority
                />
              </Link>
            </Box>

            <Box sx={{ flexGrow: 1, display: 'flex' }} />

            {/* Desktop Navigation */}
            {!isMobile && (
              <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
                {navigationItems.map((item) => (
                  <Button
                    key={item.label}
                    onClick={() => handleNavigation(item.href)}
                    sx={{ 
                      textTransform: 'none', 
                      color: 'inherit',
                      '&:hover': { backgroundColor: isHome ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.04)' }
                    }}
                  >
                    {item.label}
                  </Button>
                ))}
              </Stack>
            )}

            {/* Mobile Menu Button */}
            {isMobile && (
              <IconButton
                onClick={toggleDrawer(true)}
                sx={{ color: 'inherit' }}
              >
                <MenuIcon />
              </IconButton>
            )}
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile Drawer - slides up from bottom */}
      <Drawer
        anchor="bottom"
        open={drawerOpen}
        onClose={toggleDrawer(false)}
        sx={{
          '& .MuiDrawer-paper': {
            height: '50vh',

            borderRadius: '16px 16px 0 0 !important',
          }
        }}
      >
        <DrawerContent />
      </Drawer>
    </>
  );
}
