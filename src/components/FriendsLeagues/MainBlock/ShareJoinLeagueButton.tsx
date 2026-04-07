import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "@tanstack/react-router";

//* API
import { useJoinLeagueMutation } from "@/api/leagues/join.ts";

//* Assets
import { Spinner } from "@/assets/icons/Spinner.tsx";

//* Components
import { Button } from "@/components/ui/button.tsx";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
} from "@/components/ui/drawer.tsx";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp.tsx";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
} from "@/components/ui/form.tsx";
import { toast } from "@/components/ui/use-toast.ts";

//* Lib
import { cn } from "@/lib/utils.ts";

//* Routes
import { Route } from "@/routes/share-join-league.$code";

const FormSchema = z.object({
  code: z.string().min(6),
});

export const ShareJoinLeagueButton = () => {
  //* State
  const [isOpen, setIsOpen] = useState(false);
  const [canSubmit, setCanSubmit] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  //* Translations
  const { t } = useTranslation();

  //* Router
  const navigate = useNavigate();

  //* Mutations
  const { mutate: joinLeague, isPending } = useJoinLeagueMutation({
    mutationConfig: {
      onSuccess: () => {
        setIsOpen(false);
        setIsSubmitting(false);
        navigate({ to: "/" });
        toast({
          title: t("joinLeague.success.title"),
          description: t("joinLeague.success.message"),
          variant: "success",
        });
      },
      onMutate: () => {
        setIsSubmitting(true);
      },
      onError: (error) => {
        console.error("Error:", error);
        toast({
          title: t("joinLeague.error.title"),
          description: t("joinLeague.error.message"),
          variant: "destructive",
        });
        setIsSubmitting(false);
      },
    },
  });

  //* Form
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      code: "",
    },
  });
  const watchCode = form.watch("code");

  // Form State Effects
  useEffect(() => {
    if (watchCode.length === 6) {
      setCanSubmit(true);
    } else {
      setCanSubmit(false);
    }
  }, [watchCode]);

  const handleSubmit = form.handleSubmit((data) => {
    if (data.code.length !== 6) {
      toast({
        title: t("shareJoinLeague.error.codeLength"),
        description: t("shareJoinLeague.error.codeLengthDescription"),
        variant: "destructive",
      });
      return;
    }

    joinLeague(data);
  });

  //* Share Link
  // Check a code is provided in the URL
  const codeFromURL = Route.useParams().code;
  useEffect(() => {
    //! Bad Friends League Code
    if (codeFromURL && codeFromURL.length !== 6) {
      toast({
        title: t("shareJoinLeague.error.codeLength"),
        description: t("shareJoinLeague.error.codeLengthDescription"),
        variant: "destructive",
      });
    }

    //* Good Friends League Code
    if (codeFromURL && codeFromURL.length === 6) {
      setIsOpen(true);
      form.setValue("code", codeFromURL);
    }
  }, [codeFromURL, form, t]);

  return (
    <Drawer open={isOpen} onOpenChange={setIsOpen}>
      <Button
        className="w-full flex-1"
        variant="secondary"
        onClick={() => setIsOpen(true)}
      >
        {t("friendsLeagues.joinLeague")}
      </Button>

      <DrawerContent
        className="px-4 top-0 bottom-auto"
        aria-describedby={t("friendsLeagues.joinFriendLeague")}
      >
        <Form {...form}>
          <form onSubmit={handleSubmit}>
            <DrawerHeader className="px-8">
              <h2 className="py-4 text-center font-gobold text-3xl">
                {t("friendsLeagues.joinFriendLeague")}
              </h2>
              <p className="text-center text-sm text-gray">
                {t("friendsLeagues.enterPIN")}
              </p>
              <div className={"my-4"}>
                <FormField
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <InputOTP maxLength={6} {...field}>
                          <InputOTPGroup>
                            <InputOTPSlot index={0} />
                            <InputOTPSlot index={1} />
                            <InputOTPSlot index={2} />
                            <InputOTPSlot index={3} />
                            <InputOTPSlot index={4} />
                            <InputOTPSlot index={5} />
                          </InputOTPGroup>
                        </InputOTP>
                      </FormControl>
                    </FormItem>
                  )}
                  name="code"
                  control={form.control}
                />
              </div>
            </DrawerHeader>

            <Button
              type="submit"
              className="flex w-full items-center justify-center gap-2 transition-all ease-in"
              disabled={isPending || !canSubmit || isSubmitting}
              variant="secondary"
            >
              {t("friendsLeagues.joinLeague")}
              <Spinner
                className={cn(
                  "hidden h-4 w-4 text-white opacity-0 transition-all ease-in",
                  isSubmitting && "block opacity-100",
                )}
              />
            </Button>
          </form>
        </Form>
      </DrawerContent>
    </Drawer>
  );
};
