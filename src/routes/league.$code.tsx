import { createFileRoute } from "@tanstack/react-router";
import { ShareCodeSection } from "@/components/FriendsLeagues/MainBlock/ShareCodeSection.tsx";

export const Route = createFileRoute("/league/$code")({
  component: ShareCodeSection,
});
