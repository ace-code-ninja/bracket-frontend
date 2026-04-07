import { useNavigate } from "@tanstack/react-router";
import { FC } from "react";
import { PlusCircle } from "lucide-react";
import { League } from "@/@types/api.types.ts";

export const AddUserButton: FC<{ league: League }> = ({ league }) => {
  const navigate = useNavigate();

  const onClick = () => {
    navigate({
      to: "/league/" + league.code,
    });
  };

  return (
    <button onClick={onClick} className="flex items-start">
      <PlusCircle />
    </button>
  );
};
