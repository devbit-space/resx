export const defaultPhotoUrl = "/Images/avatar.jpg";

export const userMenubarLinkItems = [
  { icon: "Dashboard", label: "Dashboard", link: "/dashboard" },
  { icon: "Surveys", label: "My Surveys", link: "/dashboard/my_surveys" },
  { icon: "Reputation", label: "Reputation", link: "/dashboard/reputation" },
  { icon: "Experiences", label: "Experiences", link: "/dashboard/experiences" },
  { icon: "Data", label: "Data", link: "/dashboard/data", newTab: true },
  { icon: "Reports", label: "Reports", link: "/dashboard/reports" },
  { icon: "Tools", label: "Tools", link: "/dashboard/friend" },
];

export const inviteCategories = [
  {
    label: "Maximise rating",
    invites: 115,
    description: "Solicit more of the highest scoring reviews to boost your average ratings.",
  },
  {
    label: "Balanced",
    invites: 96,
    description: "Blend general rating uplift with a spread of detailed positive experiences.",
  },
  {
    label: "Improve summary",
    invites: 46,
    description: "Drive detailed reviews to balance out specific weaknesses in existing review summaries.",
  },
];
