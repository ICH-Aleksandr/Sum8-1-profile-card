import { useState } from "react";
import {
  Card,
  CardContent,
  CardActions,
  Avatar,
  Typography,
  Button,
  TextField,
  Slider,
  Stack,
  Switch,
  Alert,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  Chip,
  Box,
  Divider,
  Paper,
} from "@mui/material";

const roleOptions = [
  { value: "developer", label: "💻 Разработчик" },
  { value: "designer", label: "🎨 Дизайнер" },
  { value: "manager", label: "📋 Менеджер" },
  { value: "analyst", label: "📊 Аналитик" },
];

export default function ProfilePlayground() {
  const [profileSettings, setProfileSettings] = useState({
    name: "Анна",
    surname: "Петрова",
    avatarSize: 43,
    buttonColor: "primary",
    isOnline: false,
    cardVariant: "elevation",
    showAlert: true,
    role: "developer",
    cardSize: "medium",
  });

  const update = (key, value) =>
    setProfileSettings((prev) => ({ ...prev, [key]: value }));

  const initials =
    (profileSettings.name?.[0] || "") + (profileSettings.surname?.[0] || "");

  const roleLabel =
    roleOptions.find((r) => r.value === profileSettings.role)?.label ||
    "💻 Разработчик";

  const buttonSize =
    profileSettings.cardSize === "small"
      ? "small"
      : profileSettings.cardSize === "large"
        ? "large"
        : "medium";

  return (
    <Box
      style={{
        minHeight: "100vh",
        backgroundColor: "#f5f6fa",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
      }}
    >
      <Stack direction="row" spacing={3} alignItems="flex-start">
        <Paper
          elevation={0}
          style={{
            width: 350,
            border: "1px solid #e0e0e0",
            borderRadius: 12,
            padding: 20,
            backgroundColor: "#fff",
          }}
        >
          <Stack
            direction="row"
            spacing={1}
            alignItems="center"
            style={{ marginBottom: 16 }}
          >
            <Typography variant="h6" style={{ fontWeight: 600, color: "#333" }}>
              🧑 Карточка профиля
            </Typography>
          </Stack>

          <Card
            variant={profileSettings.cardVariant}
            style={{ borderRadius: 12 }}
          >
            <CardContent>
              <Stack
                direction="row"
                spacing={2}
                alignItems="center"
                style={{ marginBottom: 16 }}
              >
                <Avatar
                  style={{
                    width: profileSettings.avatarSize,
                    height: profileSettings.avatarSize,
                    backgroundColor:
                      profileSettings.buttonColor === "primary"
                        ? "#1976d2"
                        : profileSettings.buttonColor === "secondary"
                          ? "#9c27b0"
                          : profileSettings.buttonColor === "success"
                            ? "#2e7d32"
                            : "#d32f2f",
                    fontSize: profileSettings.avatarSize * 0.4,
                    fontWeight: 700,
                    transition: "all 0.4s ease",
                  }}
                >
                  {initials || "?"}
                </Avatar>

                <Box>
                  <Typography variant="subtitle1" style={{ fontWeight: 700 }}>
                    {profileSettings.name || "—"}{" "}
                    {profileSettings.surname || ""}
                  </Typography>
                  <Typography
                    variant="body2"
                    style={{
                      color: profileSettings.isOnline ? "#2e7d32" : "#888",
                      transition: "color 0.3s ease",
                    }}
                  >
                    {profileSettings.isOnline ? "● Онлайн" : "○ Офлайн"}
                  </Typography>
                </Box>
              </Stack>

              <Chip
                label={roleLabel}
                size="small"
                variant="outlined"
                color={profileSettings.buttonColor}
                style={{ marginBottom: 16, fontSize: 12 }}
              />

              {profileSettings.showAlert && (
                <Alert severity="info" style={{ fontSize: 12 }}>
                  Профиль активен
                </Alert>
              )}
            </CardContent>

            <CardActions style={{ marginBottom: 8 }}>
              <Button
                variant="contained"
                color={profileSettings.buttonColor}
                size={buttonSize}
              >
                Написать
              </Button>
              <Button
                variant="outlined"
                color={profileSettings.buttonColor}
                size={buttonSize}
              >
                Предложить работу
              </Button>
            </CardActions>
          </Card>
        </Paper>
      </Stack>
    </Box>
  );
}
