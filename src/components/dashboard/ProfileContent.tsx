"use client";
import { Avatar, Button, Card, Chip } from "@heroui/react";
import {  FiMapPin, FiMail, FiPhone, FiCalendar, FiUsers} from "react-icons/fi";
import type { ProfileContentProps } from "@/types/profile";
import ProfilePicture from "./ProfilePicture";
import { authClient } from "@/lib/auth-client";
import EditProfileModal from "./EditProfileModal";
import { useEffect, useState } from "react";
import { getCategories } from "@/lib/fetchData";

interface InfoProps {
    icon: React.ReactNode;
    label: string;
    value: string;
}
interface CampaignCategory {
    _id: string;
    name: string;
    description: string;
}

const ProfileContent = ({ profile, roles, isOwnProfile, onEdit }: ProfileContentProps) => {
    const [categories, setCategories] = useState<CampaignCategory[]>([]);
    const [selectedCategories, setSelectedCategories] = useState<string[]>(
        profile.campaignPreferences || []
    );
    const [savingPreferences, setSavingPreferences] = useState(false);
    const [preferenceMessage, setPreferenceMessage] = useState("");

    const fetchCategories = async () => {
        const data = await getCategories();
        setCategories(data);
    };

    useEffect(() => {
        fetchCategories();
    }, []);
    

    const role = roles.find((item) => item.slug === profile.role);
    const memberSince = new Date(profile.createdAt).toLocaleDateString("en-GB", { month: "long", year: "numeric" });

    const handleImageChange = async (imageUrl: string): Promise<void> => {
        const { error } = await authClient.updateUser({
            image: imageUrl,
        });

        if (error) {
            throw new Error(error.message || "Failed to update profile picture");

        }
    };
    const handleProfileUpdate = async (formData: {
        name: string;
        phone: string;
        location: string;
        bio: string;
    }): Promise<void> => {
        const { error } = await authClient.updateUser(formData);

        if (error) {
            throw new Error(error.message || "Update failed");
        }


    };

    const handleCategoryChange = (categoryId: string) => {
        setSelectedCategories((prev) =>
            prev.includes(categoryId)
                ? prev.filter((id) => id !== categoryId)
                : [...prev, categoryId]
        );
    };

    const handleSavePreferences = async () => {
        setSavingPreferences(true);
        setPreferenceMessage("");

        try {
            const { error } = await authClient.updateUser({
                campaignPreferences: selectedCategories,
            });

            if (error) {
                throw new Error(error.message || "Failed to save preferences");
            }

            setPreferenceMessage("Preferences saved successfully!");
        } catch (error) {
            setPreferenceMessage(
                error instanceof Error ? error.message : "Something went wrong"
            );
        } finally {
            setSavingPreferences(false);
        }
    };

    return (
        <div className="mx-auto max-w-5xl space-y-6">
            <Card className="overflow-hidden border border-gray-100 shadow-sm">
                <div className="h-40 bg-gradient-to-r from-[#0F4C5C] to-[#1D7180] sm:h-56" />
                <div className="px-5 pb-6 sm:px-8">
                    <div className="-mt-14 flex flex-col gap-4 sm:-mt-16 sm:flex-row sm:items-end sm:justify-between">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
                            <div className="relative w-fit">
                                {isOwnProfile ? (
                                    <ProfilePicture
                                        image={profile.image || ""}
                                        name={profile.name || ""}
                                        onImageChange={handleImageChange}
                                    />
                                ) : (
                                    <Avatar className="h-28 w-28">
                                        <Avatar.Image
                                            src={profile.image || ""}
                                            alt={profile.name}
                                        />
                                        <Avatar.Fallback>
                                            {profile.name?.charAt(0).toUpperCase()}
                                        </Avatar.Fallback>
                                    </Avatar>
                                )}
                            </div>

                            <div className="pb-1">
                                <h1 className="text-2xl font-bold text-[#1D2D44]">{profile.name}</h1>
                                <div className="mt-2 flex flex-wrap items-center gap-2">
                                    <Chip size="sm" color="success">{role?.name || "Member"}</Chip>
                                    <span className="text-xs text-gray-400">Member since {memberSince}</span>
                                </div>
                            </div>
                        </div>
                        {isOwnProfile ? (

                            <EditProfileModal
                                user={profile}
                                onUpdate={handleProfileUpdate}
                            />

                        ) : null}
                    </div>
                    {profile.bio && <p className="mt-5 max-w-2xl text-sm leading-7 text-gray-600">{profile.bio}</p>}
                </div>
            </Card>

            <div className="grid gap-6 md:grid-cols-3">
                <Card className="border border-gray-100 md:col-span-2">
                    <div className="space-y-5 p-5 sm:p-6">
                        <div>
                            <h2 className="text-lg font-bold text-[#1D2D44]">About</h2>
                            <p className="mt-1 text-sm text-gray-500">Personal information and profile details.</p>
                        </div>
                        <div className="border-t border-gray-100" />
                        <div className="grid gap-5 sm:grid-cols-2">
                            {profile.location && <Info icon={<FiMapPin />} label="Location" value={profile.location} />}
                            {isOwnProfile && (
                                <>
                                    <Info icon={<FiMail />} label="Email" value={profile.email} />
                                    <Info icon={<FiPhone />} label="Phone" value={profile.phone || "Not provided"} />
                                </>
                            )}
                            <Info icon={<FiCalendar />} label="Joined" value={memberSince} />
                        </div>
                    </div>
                </Card>

                <Card className="border border-gray-100">
                    <div className="flex flex-col gap-4 p-5 sm:p-6">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E36414]/10 text-2xl text-[#E36414]">
                            <FiUsers />
                        </div>
                        <h2 className="text-lg font-bold text-[#1D2D44]">{role?.name || "Community Member"}</h2>
                        <p className="text-sm leading-6 text-gray-500">A member of the CareBridge community, helping build a better and more supportive community.</p>
                    </div>
                </Card>
            </div>
            {isOwnProfile && (
                <Card className="border border-gray-100">
                    <div className="space-y-5 p-5 sm:p-6">
                        <div>
                            <h2 className="text-lg font-bold text-[#1D2D44]">
                                Campaign Preferences
                            </h2>
                            <p className="mt-1 text-sm text-gray-500">
                                Select the donation categories you are interested in.
                                We will notify you about matching campaigns in your location.
                            </p>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-2">
                            {categories.map((category) => (
                                <label
                                    key={category._id}
                                    className="flex cursor-pointer items-start gap-3 rounded-lg border border-gray-200 p-3 hover:border-[#0F4C5C]"
                                >
                                    <input
                                        type="checkbox"
                                        checked={selectedCategories.includes(category._id)}
                                        onChange={() => handleCategoryChange(category._id)}
                                        className="mt-1 accent-[#0F4C5C]"
                                    />

                                    <div>
                                        <p className="text-sm font-semibold text-[#1D2D44]">
                                            {category.name}
                                        </p>
                                        <p className="mt-1 text-xs text-gray-500">
                                            {category.description}
                                        </p>
                                    </div>
                                </label>
                            ))}
                        </div>

                        {categories.length === 0 && (
                            <p className="text-sm text-gray-500">
                                No donation categories available.
                            </p>
                        )}

                        <div className="flex flex-wrap items-center gap-3">
                            <Button
                                onPress={handleSavePreferences}
                                isDisabled={savingPreferences}
                                className="bg-[#0F4C5C] text-white"
                            >
                                {savingPreferences ? "Saving..." : "Save Preferences"}
                            </Button>

                            {preferenceMessage && (
                                <p className="text-sm text-gray-600">
                                    {preferenceMessage}
                                </p>
                            )}
                        </div>
                    </div>
                </Card>
            )}
        </div>
    );
};

const Info = ({ icon, label, value }: InfoProps) => (
    <div className="flex items-center gap-3">
        <span className="text-lg text-[#0F4C5C]">{icon}</span>
        <div className="min-w-0">
            <p className="text-xs text-gray-400">{label}</p>
            <p className="break-words text-sm font-medium text-[#1D2D44]">{value}</p>
        </div>
    </div>
);

export default ProfileContent;
