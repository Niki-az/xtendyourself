import { API_BASE_URL } from "./config";

export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  author: string;
  excerpt: string;
  image: string;
  paragraphs: string[];
};

// Static fallback data — used whenever API_BASE_URL is unset or the API call fails.
export const blogPosts: BlogPost[] = [
  {
    slug: "the-environmentally-responsible-hair-salon-in-cave-creek-az",
    title: "Environmentally Responsible Hair Salon in Cave Creek, AZ",
    date: "Jul 22, 2020",
    author: "Timarie",
    excerpt: "Helping the environment, one bottle at a time.",
    image: "/images/Depositphotos_7694559_l-2015-400x250.jpg",
    paragraphs: [
      "Helping the environment, one bottle at a time",
      "At Xtend Yourself Hair Salon we are all about giving back, extending a helping hand and being an all around environmentally responsible hair salon. In that vein we are offering a $5.00 discount* on all refillable products when you bring your emptied bottle back into the salon for a refill.",
      "*With service only | Does not apply to liter sizes or larger",
      "Refillable products include: Deva No Poos, Deva One Conditions, Deva Gels, Deva B'lieve In, Evo Customized Color Extending Conditioning at Home Treatments, Embrace the Curls Shampoo, Embrace the Curls CoWash.",
      "If you have any questions please feel free to contact us! We look forward to seeing you and together, doing our part to alleviate plastic waste!",
    ],
  },
  {
    slug: "a-salon-photo-shoot-a-wedding-and-travel",
    title: "A Salon Photo Shoot, a Wedding and Travel!",
    date: "Jul 20, 2020",
    author: "Timarie",
    excerpt: "Custom wedding hair services — what a whirlwind things have been here!",
    image: "/images/AVCalla-Amber-7-400x250.jpg",
    paragraphs: [
      "Custom wedding hair services. Whew! What a whirlwind things have been here!!! End of February, beginning of March was INSANE, AMAZING AND UPLIFTING!!!",
      "We did our first ever salon photo shoot for the website, etc. and it was amazing! We had 8 models, all with customized hair extensions, color and cuts, along with makeup! It took over a month to prepare the extensions for each model, and then a week to do complete color changes to the models. On the morning of the shoot (it was a two day shoot, 4 models each day) we installed the extensions, refined the cuts, did the makeup and wardrobe and finally the shoot.",
      "On the first day I was lucky to have help in the form of makeup artist Kyle Rosenfield. He was an amazing help that day…The second day it was all on me!",
      "It couldn't have happened without the amazing talents of Anthony Calla of AVCalla.com photography! He was astounding! If ever you are looking for a photographer for your business, wedding or any other reason, this is your guy in AZ!",
      "Needless to say this shoot was done just one week before my wedding and in between the shoot and the wedding I needed to take a trip back to NYC to complete my retraining as an educator for Deva Curl. I used to work at DevaChan in Manhattan and educated for them briefly before I left the country. Now that I am back I have been interested in getting involved again as an educator as I am passionate about curly hair, people with curly hair and helping women, and men, love the hair they are in! I also used to educate for Goldwell, Swarzkopf and Chromastics Color lines. I love teaching. I love teaching my peers as well as my clients.",
      "The wedding was wonderful. We had about 150 guests, a band, a guitarist, and a karaoke DJ. The weather was perfect and the food, from Roberts' Catering in Cave Creek, was divine as always.",
      "We have used him a number of times and every time he delivers amazing food, attentive staff and attention to detail.",
      "We hope to see you here at Xtend Yourself Hair Salon. Enjoy a relaxing atmosphere either in our private home studio or where ever you happen to be. Let us help you Xtend the beauty within….",
    ],
  },
  {
    slug: "xtending-ourselves-for-a-good-cause",
    title: "Xtending Ourselves for a Good Cause",
    date: "Jul 20, 2020",
    author: "Timarie",
    excerpt: "Niki volunteers at the Ironwood Cancer Research Center Boutique.",
    image: "/images/Ironwood-Cancer-Research-Centers-doctors-400x250.png",
    paragraphs: [
      "This week was busy for us here at Xtend Yourself Hair Salon. Niki was re-certified as a LOOK GOOD…FEEL BETTER educator here in Arizona and started her first week as a volunteer in the Ironwood Cancer Research Center Boutique in the Cave Creek office. There they donate wigs to their patients undergoing chemotherapy and provide support for them via wig maintenance, makeup application, free hats, scarves and other head coverings as well as ongoing education via the LOOK GOOD…FEEL BETTER program, among others. Niki did one wig styling on a woman who received her very first wig through Ironwood just a few days before and will possibly be coming into Xtend Yourself to get her second wig colored. We also gave away a few scarves and some Deva samples of No Poo and One Condition. Both of these products are excellent for caring for wigs, both natural and synthetic.",
      "Take care from Xtend Yourself Hair Salon in Cave Creek AZ.",
    ],
  },
  {
    slug: "custom-wigs",
    title: "Custom Wigs and Seamless Hair Extensions",
    date: "Jul 20, 2020",
    author: "Timarie",
    excerpt: "A two day custom wig making course at Marcella Ellis Studios.",
    image: "/images/Depositphotos_14202477_l-2015-400x250.jpg",
    paragraphs: [
      "I just got back from a two day custom wig making course at Marcella Ellis Studios. What an amazing learning experience that was.",
      "I got the idea to learn to make custom wigs from volunteering at Ironwood Cancer Research Center's boutique. We supply the patients there with donated and new wigs for the chemotherapy patients as well as cutting them and teaching them how to wear the wigs. I saw that most of the wigs donated were very, very short, and thought I might be able to make some rather inexpensively and give them to the clients. I am going to look for donated hair and wig bases and make custom wigs for these amazing women! (If you know of anyone who might be willing to donate the hair, let me know…either human or synthetic.)",
      "I am also going to be offering customized wig making services for clients at a markedly lower price than what you might find in the stores for custom sized wigs. I also now offer hand made, custom, seamless extension. Bring your own hair or choose from Xtend Yourself offerings. You CAN have it your way!",
      "Soon I will be learning how to ventilate as well and thus truly extend my skills, knowledge and helping hand. Thank you for taking the time to check out our blog and we hope to hear from you soon!",
    ],
  },
];

// --- Backend-ready data access -------------------------------------------
// Swap to a real API by setting NEXT_PUBLIC_API_BASE_URL (see src/lib/config.ts).
// No other code needs to change: these two functions are the only thing
// pages call, and they fall back to the static array above whenever the API
// isn't configured or a request fails.

async function fetchFromApi<T>(path: string): Promise<T | null> {
  if (!API_BASE_URL) return null;
  try {
    const res = await fetch(`${API_BASE_URL}${path}`, { next: { revalidate: 3600 } });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  const fromApi = await fetchFromApi<BlogPost[]>("/posts");
  return fromApi ?? blogPosts;
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | undefined> {
  const fromApi = await fetchFromApi<BlogPost>(`/posts/${slug}`);
  if (fromApi) return fromApi;
  return blogPosts.find((p) => p.slug === slug);
}
