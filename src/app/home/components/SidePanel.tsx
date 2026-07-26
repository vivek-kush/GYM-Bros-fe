import Box from "@mui/material/Box";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import { useRouter } from "next/navigation";
import colors from "@/theme/colors";
import {
  IconHome,
  IconUser,
  IconHistory,
  IconChartBar,
  IconLogout,
  IconList,
} from "@tabler/icons-react";

import Avatar from "@mui/material/Avatar";
import Typography from "@mui/material/Typography";

const menuItems = [
  { key: "home", label: "Home", icon: <IconHome size={22} /> },
  { key: "profile", label: "Profile", icon: <IconUser size={22} /> },
  { key: "exercises", label: "Exercises", icon: <IconList size={22} /> },
  {
    key: "allWorkouts",
    label: "All Workouts",
    icon: <IconHistory size={22} />,
  },
  { key: "analysis", label: "Analysis", icon: <IconChartBar size={22} /> },
  { key: "logout", label: "Logout", icon: <IconLogout size={22} /> },
];

export default function SidePanel({
  selected,
  onSelect,
  user,
  showAppTitle = false,
}: {
  selected: string;
  onSelect: (key: string) => void;
  user: { name: string; username: string };
  showAppTitle?: boolean;
}) {
  const router = useRouter();
  return (
    <Box
      sx={{
        width: { xs: 280, md: 300 },
        bgcolor: colors.background.paper,
        minHeight: "100%",
        height: { xs: "100%", md: "100dvh" },
        borderRight: `1px solid ${colors.divider}`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        pt: 4,
        position: { xs: "static", md: "sticky" },
        top: { md: 0 },
        alignSelf: { md: "flex-start" },
        overflowY: { md: "auto" },
      }}
    >
      {showAppTitle ? (
        <Typography
          variant="h6"
          sx={{
            color: colors.primary.dark,
            fontWeight: 800,
            letterSpacing: 0.5,
            mb: 5,
          }}
        >
          Welcome to Gym Bros
        </Typography>
      ) : null}
      <Avatar src="/pp.jpg" sx={{ width: 80, height: 80, mb: 2 }} />
      <Typography
        variant="subtitle1"
        sx={{ color: colors.text.secondary, fontWeight: 400 }}
      >
        {user.name}
      </Typography>
      <Typography
        variant="h6"
        sx={{ color: colors.primary.main, fontWeight: 700, mb: 3 }}
      >
        @{user.username}
      </Typography>
      <Box sx={{ flex: 1, width: "100%" }}>
        <List sx={{ mt: 2 }}>
          {menuItems
            .filter((item) => item.key !== "logout")
            .map((item) => (
              <ListItem key={item.key} disablePadding>
                <ListItemButton
                  selected={selected === item.key}
                  onClick={() => {
                    onSelect(item.key);
                    if (item.key === "profile") {
                      router.push("/profile");
                    }
                  }}
                  sx={{
                    bgcolor:
                      selected === item.key
                        ? `${colors.primary.dark} !important`
                        : undefined,
                    color:
                      selected === item.key
                        ? colors.primary.contrastText
                        : undefined,
                  }}
                >
                  <ListItemIcon
                    sx={{
                      color:
                        selected === item.key
                          ? colors.primary.contrastText
                          : undefined,
                    }}
                  >
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText primary={item.label} />
                </ListItemButton>
              </ListItem>
            ))}
        </List>
      </Box>

      <Box sx={{ width: "100%", mb: 3 }}>
        <List>
          <ListItem key="logout" disablePadding>
            <ListItemButton
              selected={selected === "logout"}
              onClick={() => {
                localStorage.removeItem("userId");
                router.replace("/login");
              }}
              sx={{
                bgcolor:
                  selected === "logout" ? colors.background.dark : undefined,
                color:
                  selected === "logout"
                    ? colors.primary.contrastText
                    : undefined,
              }}
            >
              <ListItemIcon
                sx={{
                  color:
                    selected === "logout"
                      ? colors.primary.contrastText
                      : undefined,
                }}
              >
                <IconLogout size={22} />
              </ListItemIcon>
              <ListItemText primary="Logout" />
            </ListItemButton>
          </ListItem>
        </List>
      </Box>
    </Box>
  );
}
