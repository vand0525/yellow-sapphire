export type Site = {
  servicesHeadline?: string | null
  servicesIntroduction?: string | null
  testimonialsHeadline?: string | null
  testimonialsIntroduction?: string | null
  footerHeadline?: string | null
  footerIntroduction?: string | null
}

export const defaultSite: Site = {
  servicesHeadline: 'Our Services',
  servicesIntroduction:
    'Our core services focus on helping organizations embrace new opportunities, overcome challenges, and achieve meaningful results.',
  testimonialsHeadline: 'What Our Clients Say',
  testimonialsIntroduction:
    'Discover how we’ve helped businesses navigate challenges, explore new opportunities, and achieve their goals through practical guidance and collaboration.',
  footerHeadline: "Let's Discuss Your Next Steps.",
  footerIntroduction:
    'Choose a time that works for you through Google Workspace and receive an automatic calendar invitation.',
}
