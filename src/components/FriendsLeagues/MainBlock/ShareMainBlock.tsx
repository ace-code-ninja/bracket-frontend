import { useTranslation } from "react-i18next";

//* Components
import { CreateButton } from "./CreateButton.tsx";
import { ShareJoinLeagueButton } from "./ShareJoinLeagueButton";

export const ShareMainBlock = () => {
  //* Translations
  const { t } = useTranslation();

  return (
    <>
      <div className={`mt-4 rounded-b-xl bg-cover bg-center bg-no-repeat p-4`}>
        <p className="mx-6 mt-4 text-sm">
          {t("friendsLeagues.createPrivateLeaderboard")}
        </p>
        <div className="mt-4 grid grid-cols-2 items-center gap-3">
          <ShareJoinLeagueButton />
          <CreateButton />
        </div>
      </div>
      <p className="ml-4 mt-2 text-[10px] text-[#979797]">
        {t("friendsLeagues.receivedInvite")}
      </p>
    </>
  );
};
