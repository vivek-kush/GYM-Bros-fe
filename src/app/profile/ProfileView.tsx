"use client";

import { useCallback, useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import CircularProgress from "@mui/material/CircularProgress";
import Button from "@mui/material/Button";
import Alert from "@mui/material/Alert";
import colors from "@/theme/colors";
import { fetchUser, getUserBmiHistory, updateUser } from "@/api/user";
import type { GetUserBmiHistoryResponse, GetUserResponse } from "@/api/types";
import { formatDisplayDate } from "@/utils/formatDate";
import ProfileHeaderCard from "../common/components/ProfileHeaderCard";
import ProfileEditForm from "./components/ProfileEditForm";
import ProfileDetailsGrid from "./components/ProfileDetailsGrid";
import ProfileInsightsCard from "./components/ProfileInsightsCard";
import ProfileTrendCharts from "./components/ProfileTrendCharts";
import type { ProfileFormState } from "./components/types";

export default function ProfileView() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [user, setUser] = useState<GetUserResponse | null>(null);
  const [bmiHistory, setBmiHistory] = useState<GetUserBmiHistoryResponse>([]);
  const [showFeetInches, setShowFeetInches] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [form, setForm] = useState<ProfileFormState>({
    name: "",
    username: "",
    email: "",
    dateOfBirth: "",
    height: "",
    weight: "",
  });

  const toDateInputValue = (value: string | undefined): string => {
    if (!value) return "";
    return value.slice(0, 10);
  };

  const populateFormFromUser = useCallback((nextUser: GetUserResponse) => {
    setForm({
      name: nextUser.name ?? "",
      username: nextUser.username ?? "",
      email: nextUser.email ?? "",
      dateOfBirth: toDateInputValue(nextUser.dateOfBirth),
      height:
        typeof nextUser.height === "number" ? String(nextUser.height) : "",
      weight:
        typeof nextUser.weight === "number" ? String(nextUser.weight) : "",
    });
  }, []);

  const calculateAge = (dob: string): string => {
    if (!dob) return "-";
    const birthDate = new Date(dob);
    if (isNaN(birthDate.getTime())) return "-";

    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const hasNotHadBirthdayThisYear =
      today.getMonth() < birthDate.getMonth() ||
      (today.getMonth() === birthDate.getMonth() &&
        today.getDate() < birthDate.getDate());

    if (hasNotHadBirthdayThisYear) age -= 1;
    return age >= 0 ? String(age) : "-";
  };

  const cmToFeetInches = (cmValue: string): string => {
    const cm = Number(cmValue);
    if (!Number.isFinite(cm) || cm <= 0) return "-";
    const totalInches = cm / 2.54;
    const feet = Math.floor(totalInches / 12);
    const inches = Math.round(totalInches % 12);
    return `${feet} ft ${inches} in`;
  };

  const calculateBMI = (
    heightCmValue: string,
    weightKgValue: string,
  ): string => {
    const heightCm = Number(heightCmValue);
    const weightKg = Number(weightKgValue);
    if (!Number.isFinite(heightCm) || !Number.isFinite(weightKg)) return "-";
    if (heightCm <= 0 || weightKg <= 0) return "-";

    const heightM = heightCm / 100;
    const bmi = weightKg / (heightM * heightM);
    if (!Number.isFinite(bmi)) return "-";
    return bmi.toFixed(1);
  };

  useEffect(() => {
    async function loadProfileData() {
      setLoading(true);
      try {
        const userId = localStorage.getItem("userId");
        if (!userId) return;

        const [userRes, historyRes] = await Promise.all([
          fetchUser(userId),
          getUserBmiHistory(userId),
        ]);
        setUser(userRes);
        setBmiHistory(historyRes);
        populateFormFromUser(userRes);
      } finally {
        setLoading(false);
      }
    }

    loadProfileData();
  }, [populateFormFromUser]);

  useEffect(() => {
    if (!statusMessage) return;

    const timeout = window.setTimeout(() => {
      setStatusMessage("");
    }, 3500);

    return () => {
      window.clearTimeout(timeout);
    };
  }, [statusMessage]);

  const handleSaveProfile = async () => {
    const userId = user?.userId ?? localStorage.getItem("userId");
    if (!userId) return;

    setSaving(true);
    setStatusMessage("");
    try {
      const updatedUser = await updateUser(userId, {
        name: form.name.trim(),
        username: form.username.trim(),
        email: form.email.trim(),
        dateOfBirth: form.dateOfBirth || undefined,
        height: form.height ? Number(form.height) : undefined,
        weight: form.weight ? Number(form.weight) : undefined,
      });
      setUser(updatedUser);
      populateFormFromUser(updatedUser);
      const historyRes = await getUserBmiHistory(updatedUser.userId);
      setBmiHistory(historyRes);
      setIsEditing(false);
      setStatusMessage("Profile updated successfully.");
    } catch {
      setStatusMessage("Unable to update profile right now.");
    } finally {
      setSaving(false);
    }
  };

  const profileFields = [
    { label: "Name", value: form.name || "-" },
    { label: "Username", value: form.username || "-" },
    { label: "Email", value: form.email || "-" },
    {
      label: "Date of Birth",
      value: formatDisplayDate(form.dateOfBirth) || "-",
    },
    { label: "Age", value: calculateAge(form.dateOfBirth) },
    { label: "Weight", value: form.weight ? `${form.weight} kg` : "-" },
    { label: "Height", value: form.height ? `${form.height} cm` : "-" },
    { label: "Joined", value: formatDisplayDate(user?.createdAt) },
    { label: "BMI", value: calculateBMI(form.height, form.weight) },
  ];

  const handleFormChange = (field: keyof ProfileFormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleCancelEdit = () => {
    if (user) populateFormFromUser(user);
    setIsEditing(false);
    setShowFeetInches(false);
    setStatusMessage("");
  };

  return (
    <Box
      sx={{
        width: "100%",
        mx: "auto",
        minHeight: 600,
        borderRadius: 4,
        background: `linear-gradient(135deg, ${colors.primary.light}22 0%, ${colors.accent.light}33 100%)`,
        boxShadow: `0 8px 32px ${colors.primary.main}22`,
        p: { xs: 2, sm: 4 },
        position: "relative",
        overflow: "visible",
        mt: 4,
        display: "flex",
        flexDirection: "column",
        alignItems: "stretch",
        gap: 3,
      }}
    >
      {loading ? (
        <Box
          sx={{
            width: "100%",
            minHeight: 300,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <CircularProgress />
        </Box>
      ) : (
        <>
          <Typography
            variant="h4"
            fontWeight={700}
            color={colors.primary.dark}
            gutterBottom
            sx={{
              textAlign: "center",
              fontSize: { xs: "1.5rem", sm: "2.125rem" },
            }}
          >
            {form.username ? `${form.username}'s Profile` : "Profile"}
          </Typography>

          <ProfileHeaderCard
            name={form.name}
            username={form.username}
            email={form.email}
            avatarSrc="/pp.jpg"
          />

          <Box
            sx={{
              width: "100%",
              bgcolor: colors.background.paper,
              borderRadius: 3,
              p: { xs: 2, sm: 3 },
              boxShadow: `0 4px 18px ${colors.primary.main}18`,
              border: `1px solid ${colors.primary.light}44`,
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
              gap: 2,
            }}
          >
            <Typography
              variant="h6"
              sx={{ color: colors.primary.dark, fontWeight: 700, mb: 1.8 }}
            >
              Profile Overview
            </Typography>

            {statusMessage ? (
              <Box sx={{ gridColumn: { xs: "1", sm: "1 / -1" } }}>
                <Alert
                  severity={
                    statusMessage.includes("successfully") ? "success" : "error"
                  }
                >
                  {statusMessage}
                </Alert>
              </Box>
            ) : null}

            {isEditing ? (
              <ProfileEditForm
                form={form}
                showFeetInches={showFeetInches}
                saving={saving}
                joinedDate={formatDisplayDate(user?.createdAt)}
                age={calculateAge(form.dateOfBirth)}
                bmi={calculateBMI(form.height, form.weight)}
                heightFeetInches={cmToFeetInches(form.height)}
                onFieldChange={handleFormChange}
                onToggleFeetInches={() => setShowFeetInches((prev) => !prev)}
                onCancel={handleCancelEdit}
                onSave={handleSaveProfile}
              />
            ) : (
              <>
                <ProfileDetailsGrid fields={profileFields} />
                <ProfileInsightsCard
                  heightCm={form.height}
                  weightKg={form.weight}
                />

                <Box
                  sx={{
                    gridColumn: { xs: "1", sm: "1 / -1" },
                    mt: 1,
                    display: "flex",
                    justifyContent: "flex-end",
                  }}
                >
                  <Button
                    variant="contained"
                    onClick={() => {
                      setStatusMessage("");
                      setIsEditing(true);
                    }}
                    sx={{
                      background: colors.accent.main,
                      color: colors.accent.contrastText,
                      fontWeight: 700,
                      fontSize: { xs: "0.78rem", sm: "0.9rem" },
                      px: { xs: 1.5, sm: 3 },
                      py: { xs: 0.8, sm: 1 },
                      "&:hover": {
                        background: colors.accent.dark,
                      },
                    }}
                  >
                    <Box
                      component="span"
                      sx={{ display: { xs: "inline", sm: "none" } }}
                    >
                      Edit
                    </Box>
                    <Box
                      component="span"
                      sx={{ display: { xs: "none", sm: "inline" } }}
                    >
                      Edit Profile
                    </Box>
                  </Button>
                </Box>
              </>
            )}
          </Box>

          <ProfileTrendCharts history={bmiHistory} />
        </>
      )}
    </Box>
  );
}
