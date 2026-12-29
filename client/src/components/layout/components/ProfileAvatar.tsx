"use client";

import {Avatar, AvatarFallback, AvatarImage} from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu"
import Link from "next/link";
import Image from "next/image";
import {doLogout} from "@/app/actions/authActions";
import {USER_ROUTES} from "@/constants/user";
import {useTranslation} from "react-i18next";

interface Props {
  username: string;
  imageUrl: string;
}

const PROFILE_MENU_LIST = [
  {
    titleKey: "profileMenu.yourLibrary",
    items: [
      {titleKey: "profileMenu.savedItem", iconName: "saved-icon", href: USER_ROUTES.MY_LIBRARY.SAVED_ITEMS},
      // {title: "Highlights", iconName: "highlight-icon", href: USER_ROUTES.MY_LIBRARY.HIGHLIGHTS},
      // {title: "Reading History", iconName: "reading-history-icon", href: USER_ROUTES.MY_LIBRARY.READING_HISTORY},
    ]
  },
  {
    titleKey: "profileMenu.account",
    items: [
      {titleKey: "profileMenu.changePassword", iconName: "change-password-icon", href: "/change-password"},
      // {titleKey: "profileMenu.help", iconName: "help-icon", href: "/help"},
    ]
  }
]

const ProfileAvatar = ({imageUrl, username}: Props) => {
  const {t} = useTranslation();

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Image
            src={imageUrl || "/images/profile.png"}
            width={40}
            height={40}
            alt={username}
            className='cursor-pointer rounded-full object-cover'
          />
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-[300px] p-4 mt-3 text-lg" align="end">
          <DropdownMenuGroup>
            <div className="flex items-center gap-2">
              <Image
                src="/images/navbar/user-icon.png"
                alt={username}
                width={50}
                height={50}
                className=""
              />
              <div>
                <p className="text-lg leading-none">{username}</p>
                <Link href={USER_ROUTES.PROFILE} className="text-sm text-natural-500">
                  <DropdownMenuItem className="cursor-pointer pl-0 hover:text-black focus:bg-transparent">
                    {t("profileMenu.viewProfile")}
                  </DropdownMenuItem>
                </Link>
              </div>
            </div>
          </DropdownMenuGroup>
          {PROFILE_MENU_LIST.map((item, index) => (
            <DropdownMenuGroup className="mt-2" key={index}>
              <label className="text-[14px] font-normal text-[#6B7280] uppercase">{t(item.titleKey)}</label>
              {item.items.map((menuItem, index) => (
                <DropdownMenuItem className='cursor-pointer' asChild key={index}>
                  <Link href={menuItem.href}>
                    <div className="flex items-center gap-2">
                      <Avatar className="w-9 h-9">
                        <AvatarImage src={`/images/navbar/${menuItem.iconName}.png`} alt={t(menuItem.titleKey)}/>
                        <AvatarFallback/>
                      </Avatar>
                      <span className="text-[16px] font-normal leading-none">{t(menuItem.titleKey)}</span>
                    </div>
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
          ))}
          <DropdownMenuGroup className="mt-2">
            <label className="text-[16px] font-normal text-[#6B7280]"></label>
            <DropdownMenuItem className='cursor-pointer' onClick={doLogout}>
              <div className="flex items-center gap-2">
                <Avatar className="w-9 h-9">
                  <AvatarImage src={`/images/navbar/signout-icon.png`} alt=""/>
                  <AvatarFallback></AvatarFallback>
                </Avatar>
                <span className="text-[16px] font-normal leading-none">{t("profileMenu.signout")}</span>
              </div>
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  )
    ;
};

export default ProfileAvatar;