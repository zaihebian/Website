/**
 * Team roster used by /team and the home-page teaser. Copy follows the tone of
 * the rest of the site: plain sentences, specifics instead of adjectives, no
 * "passionate about" filler.
 */
export type TeamMember = {
  id: string;
  name: string;
  role: string;
  bio: string;
  photo: string;
  group: "team" | "advisors";
};

export const team: TeamMember[] = [
  {
    id: "ken-shao",
    name: "Ken Shao",
    role: "Co-founder",
    bio: "Ken is co-founder and director of LiqenTech, which builds AI-powered booking and reminder tools for hospitals and clinics. He has visited more than 300 clinics across Ireland and the US to understand where current booking systems fall short, then spent seven months with colleagues turning that into a product. Ken is a Trinity College Dublin alumnus; he worked as a software engineer at Ericsson and interned at Microsoft.",
    photo: "/team/ken-shao.png",
    group: "team",
  },
  {
    id: "parker-bai",
    name: "Parker Bai",
    role: "Product Lead, Co-founder",
    bio: "Parker leads product and engineering at LiqenTech, with a focus on practical AI systems and automation. He holds a Master's in IT from Maynooth University and a Master's in Computer Science (AI) from Jilin University, and is an AWS Certified Solutions Architect. Before moving into software and data work he spent seven years at State Grid Corporation of China(国家电网) as an electrical engineer, then a software and data systems manager.",
    photo: "/team/parker-bai.png",
    group: "team",
  },
  {
    id: "rakesh-ramaswamy",
    name: "Rakesh Ramaswamy",
    role: "Senior Solutions Architect",
    bio: "Rakesh is an enterprise solution architect with more than 14 years in cloud platforms, CRM and large-scale integrations. He has led architecture and delivery for global enterprise platforms, including payment integrations with Stripe and compliance reviews covering GDPR. At LiqenTech he owns the technical architecture and the work of connecting new features to the systems clients already run.",
    photo: "/team/rakesh-ramaswamy.png",
    group: "team",
  },
  {
    id: "hussein-kurdi-nakra",
    name: "Dr Hussein Kurdi-Nakra",
    role: "Operations Manager",
    bio: "Hussein is an HR researcher, consultant and lecturer with a PhD in Human Resource Management from Trinity Business School, where he was an adjunct associate. He previously ran an HR and training consultancy in Dubai, working with clients across healthcare and the public sector.",
    photo: "/team/hussein-kurdi-nakra.png",
    group: "team",
  },
  {
    id: "andy-mckelvey",
    name: "Andy McKelvey",
    role: "Mentor, Local Enterprise Office",
    bio: "Andy is a solutions architect and team lead with over 20 years in software, including CTO roles at Affinity EV and GreyScout. He has mentored software teams throughout his career and is studying for a Master's in Artificial Intelligence at the University of Galway. Andy mentors LiqenTech on product and marketing.",
    photo: "/team/andy-mckelvey.png",
    group: "advisors",
  },
  {
    id: "wyatt-harrop",
    name: "Wyatt Harrop",
    role: "Sales & Finance Advisor, US Market",
    bio: "Wyatt is a B2B sales leader based in Salt Lake City and currently Director of B2B Sales at Concentrix, with more than a decade in business development and channel partnerships. He spent seven years at MarketStar, including a spell as Global Sales Manager based in Dublin, and was an Alliances Manager at Google.",
    photo: "/team/wyatt-harrop.png",
    group: "advisors",
  },
  {
    id: "patrick-meegan",
    name: "Patrick Meegan",
    role: "Business Mentor, Enterprise Ireland",
    bio: "Patrick is a business consultant and qualified executive coach with more than 30 years in multinational IT, including 22 years at Microsoft, where his final role was Director of EMEA Localization. He has mentored start-ups on the Enterprise Ireland programme since 2014.",
    photo: "/team/patrick-meegan.png",
    group: "advisors",
  },
  {
    id: "lingling-liu",
    name: "Dr Lingling Liu",
    role: "Marketing Advisor",
    bio: "Lingling is founder and managing director of China Sports Business Consulting and holds a PhD in Sports Business from Coventry University. A former FIFA senior sales manager who also worked as a media officer at several FIFA World Cups, and a former journalist at CCTV5(央视体育), she specializes in partnerships and communication between Chinese and Western markets.",
    photo: "/team/lingling-liu.png",
    group: "advisors",
  },
];

export const teamPhotos = {
  width: 400,
  height: 400,
};
