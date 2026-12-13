import {sanityClient} from './sanityClient'
import type {About} from './about'
import type {Booking} from './booking'
import type {Home} from './home'
import type {Service} from './services'
import type {Site} from './site'
import type {Testimonial} from './testimonials'

export type Content = {
  home: Home | null
  about: About | null
  booking: Booking | null
  site: Site | null
  services: Service[]
  testimonials: Testimonial[]
}

export async function getContent(): Promise<Content> {
  return sanityClient.fetch<Content>(`
    {
      "home": *[_id == "home"][0]{
        headline,
        description,
        "imageUrl": image.asset->url,
      },
      "about": *[_id == "about"][0]{
        headline,
        description,
        "heroImageUrl": heroImage.asset->url,
        founder{
          name,
          roles,
          biography,
          "portraitUrl": portrait.asset->url,
          "signatureUrl": signature.asset->url,
        },
        storyTitle,
        story,
        "storyImageUrl": storyImage.asset->url,
        values[]{
          _key,
          title,
          description,
          iconName,
          "imageUrl": image.asset->url,
        },
      },
      "site": *[_id == "site"][0]{
        servicesHeadline,
        servicesIntroduction,
        testimonialsHeadline,
        testimonialsIntroduction,
        footerHeadline,
        footerIntroduction,
      },
      "booking": *[_id == "booking"][0]{
        steps[]{
          _key,
          title,
          description,
          "imageUrl": image.asset->url,
        },
        closingTitle,
        closingDescription,
        closingNote,
        schedulingUrl,
      },
      "services": *[_type == "service"] | order(_createdAt asc){
        _id,
        name,
        "slug": slug.current,
        description,
        category,
        heroDescription,
        "imageUrl": image.asset->url,
        "heroImageUrl": heroImage.asset->url,
        whatWeDoDescription,
        whatWeDo[]{
          _key,
          title,
          description,
          "imageUrl": image.asset->url,
        },
        whoWeHelpDescription,
        whoWeHelp[]{
          _key,
          "iconName": coalesce(iconName, select(
            image.asset->originalFilename == "heart-beat.svg" => "heartPulse",
            image.asset->originalFilename == "landmark.svg" => "landmark",
            image.asset->originalFilename == "shopping-bag.svg" => "shoppingBag"
          )),
          "iconUrl": image.asset->url,
          title,
          description,
        },
        howWeWorkDescription,
        howWeWork[]{
          _key,
          title,
          description,
        },
      },
      "testimonials": *[_type == "testimonials"] | order(_createdAt asc){
        _id,
        name,
        "slug": slug.current,
        description,
        serviceType,
        "serviceId": service._ref,
        clientName,
        clientTitle,
        companyName,
        companyLocation,
      }
    }
  `)
}
