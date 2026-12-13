
import { useEffect, useState } from "react";
import {
  User,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/lib/supabase";
import { toast } from "@/hooks/use-toast";

interface Profile {
  name: string;
  age: string;
  gender: string;
  bloodGroup: string;
  phone: string;
  email: string;
  location: string;
  emergencyContact: string;
}

const emptyProfile: Profile = {
  name: "",
  age: "",
  gender: "",
  bloodGroup: "",
  phone: "",
  email: "",
  location: "",
  emergencyContact: "",
};

export default function MyAccount() {
  const { t } = useLanguage();
  const { user, isLoading: authLoading } = useAuth();

  const [profile, setProfile] = useState<Profile>(emptyProfile);
  const [savedProfile, setSavedProfile] = useState<Profile>(emptyProfile);

  const [isEditingPersonal, setIsEditingPersonal] = useState(false);
  const [isEditingContact, setIsEditingContact] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  // Load patient profile from Supabase
  useEffect(() => {
    if (authLoading) return;

    if (!user) {
      setIsLoading(false);
      return;
    }

    const loadProfile = async () => {
      setIsLoading(true);

      const { data, error } = await supabase
        .from("profiles")
        .select(
          "id, full_name, age, gender, blood_group, phone, location, emergency_contact"
        )
        .eq("id", user.id)
        .single();

      if (error) {
        console.error("Profile loading error:", error);

        toast({
          title: "Unable to load profile",
          description: error.message,
          variant: "destructive",
        });

        setIsLoading(false);
        return;
      }

      const loadedProfile: Profile = {
        name: data.full_name || user.name || "",
        age: data.age != null ? String(data.age) : "",
        gender: data.gender || "",
        bloodGroup: data.blood_group || "",
        phone: data.phone || user.phone || "",
        email: user.email || "",
        location: data.location || "",
        emergencyContact: data.emergency_contact || "",
      };

      setProfile(loadedProfile);
      setSavedProfile(loadedProfile);
      setIsLoading(false);
    };

    loadProfile();
  }, [user, authLoading]);

  // Update input fields
  const updateField = (field: keyof Profile, value: string) => {
    setProfile((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Cancel editing and restore saved values
  const handleCancel = (section: "personal" | "contact") => {
    setProfile(savedProfile);

    if (section === "personal") {
      setIsEditingPersonal(false);
    } else {
      setIsEditingContact(false);
    }
  };

  // Save profile information to Supabase
  const saveProfile = async (section: "personal" | "contact") => {
    if (!user) return;

    if (section === "personal" && !profile.name.trim()) {
      toast({
        title: "Invalid information",
        description: "Please enter your full name.",
        variant: "destructive",
      });
      return;
    }

    if (
      profile.age &&
      (!Number.isInteger(Number(profile.age)) ||
        Number(profile.age) < 0 ||
        Number(profile.age) > 120)
    ) {
      toast({
        title: "Invalid age",
        description: "Please enter a valid age.",
        variant: "destructive",
      });
      return;
    }

    setIsSaving(true);

    try {
      const updates =
        section === "personal"
          ? {
              full_name: profile.name.trim(),
              age: profile.age ? Number(profile.age) : null,
              gender: profile.gender.trim() || null,
              blood_group: profile.bloodGroup.trim() || null,
            }
          : {
              phone: profile.phone.trim() || null,
              location: profile.location.trim() || null,
              emergency_contact:
                profile.emergencyContact.trim() || null,
            };

      const { error } = await supabase
        .from("profiles")
        .update(updates)
        .eq("id", user.id);

      if (error) {
        throw error;
      }

      const updatedProfile = { ...profile };

      setSavedProfile(updatedProfile);

      if (section === "personal") {
        setIsEditingPersonal(false);
      } else {
        setIsEditingContact(false);
      }

      toast({
        title: t("success"),
        description:
          section === "personal"
            ? t("personalInfoUpdated")
            : t("contactInfoUpdated"),
      });
    } catch (error: any) {
      console.error("Profile update error:", error);

      toast({
        title: "Update failed",
        description: [
          error?.message,
          error?.details,
          error?.hint,
          error?.code,
        ]
          .filter(Boolean)
          .join(" | ") || "Unable to save your information.",
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  };

  if (authLoading || isLoading) {
    return (
      <div className="flex justify-center items-center min-h-60">
        <p className="text-muted-foreground">
          Loading your profile...
        </p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="p-6 text-center">
        Please sign in to view your account.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-primary to-accent p-6 rounded-xl text-white">
        <h2 className="text-2xl font-bold mb-2">
          {t("myAccount")}
        </h2>
        <p className="text-primary-foreground/80">
          {t("managePersonalInfo")}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Personal Information */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5 text-primary" />
              {t("personalInformation")}
            </CardTitle>
            <CardDescription>
              {t("basicPersonalDetails")}
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            {!isEditingPersonal ? (
              <>
                {[
                  ["fullName", profile.name],
                  [
                    "age",
                    profile.age
                      ? `${profile.age} ${t("years")}`
                      : "Not provided",
                  ],
                  ["gender", profile.gender || "Not provided"],
                  [
                    "bloodGroup",
                    profile.bloodGroup || "Not provided",
                  ],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex items-center justify-between p-3 bg-secondary rounded-lg"
                  >
                    <span className="text-sm font-medium text-muted-foreground">
                      {t(label)}
                    </span>
                    <span className="text-sm font-semibold">
                      {value}
                    </span>
                  </div>
                ))}

                <Button
                  className="w-full mt-4"
                  variant="outline"
                  onClick={() => setIsEditingPersonal(true)}
                >
                  {t("editPersonalInfo")}
                </Button>
              </>
            ) : (
              <>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name">{t("name")}</Label>
                    <Input
                      id="name"
                      value={profile.name}
                      onChange={(e) =>
                        updateField("name", e.target.value)
                      }
                    />
                  </div>

                  <div>
                    <Label htmlFor="age">{t("age")}</Label>
                    <Input
                      id="age"
                      type="number"
                      min="0"
                      max="120"
                      value={profile.age}
                      onChange={(e) =>
                        updateField("age", e.target.value)
                      }
                    />
                  </div>

                  <div>
                    <Label htmlFor="gender">{t("gender")}</Label>
                    <Input
                      id="gender"
                      value={profile.gender}
                      onChange={(e) =>
                        updateField("gender", e.target.value)
                      }
                    />
                  </div>

                  <div>
                    <Label htmlFor="bloodGroup">
                      {t("bloodGroup")}
                    </Label>
                    <Input
                      id="bloodGroup"
                      placeholder="e.g. O+"
                      value={profile.bloodGroup}
                      onChange={(e) =>
                        updateField("bloodGroup", e.target.value)
                      }
                    />
                  </div>
                </div>

                <div className="flex gap-2 mt-4">
                  <Button
                    className="flex-1"
                    onClick={() => saveProfile("personal")}
                    disabled={isSaving}
                  >
                    {isSaving ? "Saving..." : t("saveChanges")}
                  </Button>

                  <Button
                    className="flex-1"
                    variant="outline"
                    onClick={() => handleCancel("personal")}
                    disabled={isSaving}
                  >
                    {t("cancel")}
                  </Button>
                </div>
              </>
            )}
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Phone className="h-5 w-5 text-primary" />
              {t("contactInformation")}
            </CardTitle>
            <CardDescription>
              {t("howToReach")}
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            {!isEditingContact ? (
              <>
                {[
                  {
                    icon: Phone,
                    label: "phoneNumber",
                    value: profile.phone,
                  },
                  {
                    icon: Mail,
                    label: "emailAddress",
                    value: profile.email,
                  },
                  {
                    icon: MapPin,
                    label: "location",
                    value: profile.location,
                  },
                  {
                    icon: Phone,
                    label: "emergencyContact",
                    value: profile.emergencyContact,
                  },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.label}
                      className="flex items-center gap-3 p-3 bg-secondary rounded-lg"
                    >
                      <Icon className="h-4 w-4 text-muted-foreground" />
                      <div className="flex-1">
                        <p className="text-xs text-muted-foreground">
                          {t(item.label)}
                        </p>
                        <p className="text-sm font-semibold">
                          {item.value || "Not provided"}
                        </p>
                      </div>
                    </div>
                  );
                })}

                <Button
                  className="w-full mt-4"
                  variant="outline"
                  onClick={() => setIsEditingContact(true)}
                >
                  {t("updateContactInfo")}
                </Button>
              </>
            ) : (
              <>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="phone">
                      {t("phoneNumber")}
                    </Label>
                    <Input
                      id="phone"
                      value={profile.phone}
                      onChange={(e) =>
                        updateField("phone", e.target.value)
                      }
                    />
                  </div>

                  <div>
                    <Label htmlFor="email">
                      {t("emailAddress")}
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={profile.email}
                      disabled
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      Email is managed by your login account.
                    </p>
                  </div>

                  <div>
                    <Label htmlFor="location">
                      {t("location")}
                    </Label>
                    <Input
                      id="location"
                      value={profile.location}
                      onChange={(e) =>
                        updateField("location", e.target.value)
                      }
                    />
                  </div>

                  <div>
                    <Label htmlFor="emergencyContact">
                      {t("emergencyContact")}
                    </Label>
                    <Input
                      id="emergencyContact"
                      value={profile.emergencyContact}
                      onChange={(e) =>
                        updateField(
                          "emergencyContact",
                          e.target.value
                        )
                      }
                    />
                  </div>
                </div>

                <div className="flex gap-2 mt-4">
                  <Button
                    className="flex-1"
                    onClick={() => saveProfile("contact")}
                    disabled={isSaving}
                  >
                    {isSaving ? "Saving..." : t("saveChanges")}
                  </Button>

                  <Button
                    className="flex-1"
                    variant="outline"
                    onClick={() => handleCancel("contact")}
                    disabled={isSaving}
                  >
                    {t("cancel")}
                  </Button>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
