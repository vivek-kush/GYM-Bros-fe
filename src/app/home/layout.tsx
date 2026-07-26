"use client";
import colors from "@/theme/colors";
import Box from "@mui/material/Box";
import SidePanel from "./components/SidePanel";
import IconButton from "@mui/material/IconButton";
import Drawer from "@mui/material/Drawer";
import Typography from "@mui/material/Typography";
import { getUserId } from "@/api/auth";
import { fetchUser } from "@/api/user";
import { useEffect, useState } from "react";
import type { GetUserResponse } from "@/api/types";
import { usePathname, useRouter } from "next/navigation";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";
import { IconMenu2 } from "@tabler/icons-react";

export default function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [user, setUser] = useState<GetUserResponse | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  useEffect(() => {
    const userId = getUserId();
    if (!userId) return;
    fetchUser(userId).then(setUser);
  }, []);

  const getSelected = (pathname: string) => {
    if (pathname.endsWith("/home")) return "home";
    if (pathname.includes("exercises")) return "exercises";
    if (pathname.includes("allWorkouts") || pathname.includes("workouts"))
      return "allWorkouts";
    if (pathname.includes("profile")) return "profile";
    if (pathname.includes("analysis")) return "analysis";
    return "";
  };
  const selected = getSelected(pathname);

  const handleSelect = (key: string) => {
    if (key === "home") router.push("/home");
    else if (key === "profile") router.push("/profile");
    else if (key === "exercises") router.push("/exercises");
    else if (key === "allWorkouts") router.push("/allWorkouts");
    else if (key === "analysis") router.push("/analysis");
    if (isMobile) setDrawerOpen(false);
  };

  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100dvh",
        bgcolor: colors.background.default,
        flexDirection: isMobile ? "column" : "row",
      }}
    >
      {isMobile ? (
        <>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              px: 2,
              py: 1,
              borderBottom: `1px solid ${colors.divider}`,
              bgcolor: colors.background.paper,
              position: "sticky",
              top: 0,
              zIndex: 20,
            }}
          >
            <Typography sx={{ fontWeight: 700, color: colors.primary.dark }}>
              Gym Bros
            </Typography>
            <IconButton onClick={() => setDrawerOpen(true)}>
              <IconMenu2 size={22} />
            </IconButton>
          </Box>
          <Drawer
            open={drawerOpen}
            onClose={() => setDrawerOpen(false)}
            anchor="left"
          >
            <SidePanel
              selected={selected}
              onSelect={handleSelect}
              user={{
                name: user?.name || "",
                username: user?.username || "",
              }}
            />
          </Drawer>
        </>
      ) : (
        <SidePanel
          selected={selected}
          onSelect={handleSelect}
          showAppTitle
          user={{
            name: user?.name || "",
            username: user?.username || "",
          }}
        />
      )}
      <Box
        sx={{
          flex: 1,
          p: { xs: 2, md: 4 },
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: { xs: "flex-start", md: "center" },
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
