import {
  FacebookBorderlessIcon,
  InstaBorderlessIcon,
  MediumLogo,
  TikTokLogo,
  TwitterBorderlessIcon,
} from "../assets/icons";
import { paths, staticPaths } from "../routes/paths";

export const footerMenuItems = [
  {
    title: "Terms of Service",
    path: staticPaths.termsOfService,
  },
  // {
  //   title: "Dedication Terms",
  //   path: staticPaths.dedicationTOS,
  // },
  {
    title: "Data Protection",
    path: staticPaths.dataProtection,
  },
  {
    title: "Legal Notice",
    path: staticPaths.legalNotice,
  },
  {
    title: "Contact us",
    path: staticPaths.contact,
  },
  {
    title: "Press",
    path: staticPaths.press,
  },
];

export const footerMenuItems2 = [
  {
    groupName: "Explore",
    children: [
      {
        title: "Buy NFT",
        to: paths.buyModal,
        domesticLink: true,
      },
      {
        title: "Collection",
        url: "https://opensea.io/collection/belvedere-arteq-the-kiss-by-gustav-klimt",
      },
      {
        title: "Dedications",
        to: paths.museumScreen,
        domesticLink: true,
      },
      {
        title: "Tile map",
        url: "https://pixel.arteq.io/collections/1",
      },
      {
        title: "Shop",
        to: paths.shop,
        domesticLink: true,
      },
    ],
  },
  {
    groupName: "Community",
    children: [
      {
        title: "Blog & News",
        url: "https://thekissnft.medium.com/",
      },
      // {
      //   title: "Discord",
      //   url: "https://discord.gg/G4Vrn6JXQZ",
      // },
      {
        title: "My Tokens",
        to: paths.myTokens,
        domesticLink: true,
      },
      {
        title: "FAQ",
        to: staticPaths.faq,
        domesticLink: false,
      },
    ],
  },
  {
    groupName: "More",
    children: [
      {
        title: "Terms of Service",
        to: staticPaths.termsOfService,
        domesticLink: false,
      },
      {
        title: "Data Protection",
        to: staticPaths.dataProtection,
        domesticLink: false,
      },
      {
        title: "Legal Notice",
        to: staticPaths.legalNotice,
        domesticLink: false,
      },
    ],
  },
  {
    groupName: "Company",
    children: [
      {
        title: "About us",
        to: paths.about,
        domesticLink: true,
      },
      {
        title: "Partners",
        to: paths.partners,
        domesticLink: true,
      },
      {
        title: "Contact Us",
        to: staticPaths.contact,
        domesticLink: false,
      },
      {
        title: "Press",
        to: staticPaths.press,
        domesticLink: false,
      },
    ],
  },
];

export const footerSocials = [
  {
    label: "Belvedere TikTok page",
    url: "https://twitter.com/belvederemuseum",
    icon: TwitterBorderlessIcon,
  },
  {
    label: "Belvedere TikTok page",
    url: "https://www.instagram.com/belvederemuseum/",
    icon: InstaBorderlessIcon,
  },
  {
    label: "Belvedere TikTok page",
    url: "https://www.facebook.com/belvederemuseum/",
    icon: FacebookBorderlessIcon,
  },
  {
    label: "Belvedere TikTok page",
    url: "https://www.tiktok.com/@belvederemuseum",
    icon: TikTokLogo,
  },
  {
    label: "TheKiss NFT Medium page",
    url: "https://thekissnft.medium.com/",
    icon: MediumLogo,
  },
];
