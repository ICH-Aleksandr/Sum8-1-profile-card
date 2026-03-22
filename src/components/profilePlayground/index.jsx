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
            width: 400,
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

        <Paper
          elevation={0}
          style={{
            flex: 1,
            border: "1px solid #e0e0e0",
            borderRadius: 12,
            padding: 20,
            backgroundColor: "#fff",
          }}
        >
          <Stack spacing={2.5}>
            <Stack direction="row" spacing={2}>
              <TextField
                label="Имя"
                value={profileSettings.name}
                onChange={(e) => update("name", e.target.value)}
                size="small"
                fullWidth
              />
              <TextField
                label="Фамилия"
                value={profileSettings.surname}
                onChange={(e) => update("surname", e.target.value)}
                size="small"
                fullWidth
              />
            </Stack>

            <FormControl fullWidth size="small">
              <Select
                value={profileSettings.role}
                onChange={(e) => update("role", e.target.value)}
              >
                {roleOptions.map((o) => (
                  <MenuItem key={o.value} value={o.value}>
                    {o.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <Box>
              <Typography
                variant="body2"
                style={{ color: "#666", marginBottom: 8 }}
              >
                Размер аватара: {profileSettings.avatarSize}px
              </Typography>
              <Slider
                value={profileSettings.avatarSize}
                min={32}
                max={96}
                onChange={(_, v) => update("avatarSize", v)}
              />
            </Box>

            <Divider />

            <Box>
              <Typography
                variant="body2"
                style={{ color: "#666", marginBottom: 4 }}
              >
                Цвет кнопок
              </Typography>
              <RadioGroup
                row
                value={profileSettings.buttonColor}
                onChange={(e) => update("buttonColor", e.target.value)}
              >
                {["primary", "secondary", "success", "error"].map((c) => (
                  <FormControlLabel
                    key={c}
                    value={c}
                    control={<Radio size="small" color={c} />}
                    label={c.charAt(0).toUpperCase() + c.slice(1)}
                  />
                ))}
              </RadioGroup>
            </Box>

            <Box>
              <Typography
                variant="body2"
                style={{ color: "#666", marginBottom: 4 }}
              >
                Размер кнопок
              </Typography>
              <RadioGroup
                row
                value={profileSettings.cardSize}
                onChange={(e) => update("cardSize", e.target.value)}
              >
                {["small", "medium", "large"].map((s) => (
                  <FormControlLabel
                    key={s}
                    value={s}
                    control={<Radio size="small" />}
                    label={
                      { small: "Small", medium: "Medium", large: "Large" }[s]
                    }
                  />
                ))}
              </RadioGroup>
            </Box>

            <Divider />

            <Stack spacing={1}>
              <FormControlLabel
                label="Онлайн статус"
                control={
                  <Switch
                    checked={profileSettings.isOnline}
                    onChange={(e) => update("isOnline", e.target.checked)}
                  />
                }
              />
              <FormControlLabel
                label="Показать Alert"
                control={
                  <Switch
                    checked={profileSettings.showAlert}
                    onChange={(e) => update("showAlert", e.target.checked)}
                  />
                }
              />
            </Stack>

            <Box>
              <RadioGroup
                row
                value={profileSettings.cardVariant}
                onChange={(e) => update("cardVariant", e.target.value)}
              >
                <FormControlLabel
                  value="elevation"
                  control={<Radio size="small" />}
                  label="Card с тенью"
                />
                <FormControlLabel
                  value="outlined"
                  control={<Radio size="small" />}
                  label="Card с обводкой"
                />
              </RadioGroup>
            </Box>
          </Stack>
        </Paper>
      </Stack>
    </Box>
  );
}
