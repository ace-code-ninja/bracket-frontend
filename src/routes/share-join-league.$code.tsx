import { createFileRoute } from "@tanstack/react-router";
import { ShareFriendsLobbySection } from "@/components/FriendsLeagues/ShareFriendsLobbySection.tsx";

export const Route = createFileRoute("/share-join-league/$code")({
  component: ShareFriendsLobbySection,
});
