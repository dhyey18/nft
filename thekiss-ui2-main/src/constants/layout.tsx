import FacebookIcon from "@/assets/svg/facebook";
import InstagramIcon from "@/assets/svg/instagram";
import MediumIcon from "@/assets/svg/medium";
import TiktokIcon from "@/assets/svg/tiktok";
import TwitterIcon from "@/assets/svg/twitter";
import { externalPaths, paths } from "@/routes/paths";

export const HeaderMenuItems = [
  {
    title: "Home",
    path: paths.main.home,
  },
  {
    title: "About",
    path: paths.content.about,
  },
  {
    title: "Collection",
    path: externalPaths.opensea,
    external: true,
  },
  {
    title: "News Blog",
    path: paths.content.blog,
  },
  {
    title: "Shop",
    path: paths.content.shop,
  },
  {
    title: "Partners",
    path: paths.content.partners,
  },
  {
    title: "FAQ",
    path: paths.content.faq,
  },
];

export const FooterMenuItems = [
  {
    groupName: "Explore",
    children: [
      // {
      //   title: "Buy NFT",
      //   to: "#",
      //   domesticLink: true,
      // },
      {
        title: "Collection",
        url: externalPaths.opensea,
      },
      {
        title: "Tile map",
        url: externalPaths.tilemap,
      },
      {
        title: "Shop",
        to: paths.content.shop,
        domesticLink: true,
      },
    ],
  },
  {
    groupName: "Community",
    children: [
      {
        title: "Blog & News",
        url: externalPaths.medium,
      },
      {
        title: "My Tokens",
        to: paths.main.myTokens,
        domesticLink: true,
      },
      {
        title: "FAQ",
        to: paths.content.faq,
        domesticLink: true,
      },
    ],
  },
  {
    groupName: "Company",
    children: [
      {
        title: "About us",
        to: paths.content.about,
        domesticLink: true,
      },
      {
        title: "Partners",
        to: paths.content.partners,
        domesticLink: true,
      },
      {
        title: "Contact Us",
        to: paths.static.contact,
        domesticLink: true,
      },
      {
        title: "Press",
        to: paths.static.press,
        domesticLink: true,
      },
    ],
  },
  {
    groupName: "More",
    children: [
      {
        title: "Terms of Service",
        to: paths.static.termsOfService,
        domesticLink: true,
      },
      {
        title: "Data Protection",
        to: paths.static.dataProtection,
        domesticLink: true,
      },
      {
        title: "Legal Notice",
        to: paths.static.legalNotice,
        domesticLink: true,
      },
    ],
  },
];

export const FooterSocials = [
  {
    label: "Belvedere Twitter page",
    url: externalPaths.twitter,
    icon: <TwitterIcon />,
  },
  {
    label: "Belvedere Instagram page",
    url: externalPaths.instagram,
    icon: <InstagramIcon />,
  },
  {
    label: "Belvedere Facebook page",
    url: externalPaths.fb,
    icon: <FacebookIcon />,
  },
  {
    label: "Belvedere TikTok page",
    url: externalPaths.tiktok,
    icon: <TiktokIcon />,
  },
  {
    label: "TheKiss NFT Medium page",
    url: externalPaths.medium,
    icon: <MediumIcon />,
  },
];
